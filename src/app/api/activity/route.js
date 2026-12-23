import { groupSubmissions } from "@/submissions";

async function request(url) {
  const response = await fetch(url, {
    cache: "no-store",
    signal: AbortSignal.timeout(8000),
    headers: {
      "User-Agent": "KawserPortfolio/1.0",
      "Accept-Language": "en-US",
    },
  });
  if (!response.ok) throw new Error("Activity provider unavailable");
  return response;
}

// The public listing remains available when the shared REST quota runs out.
async function repositoryListing() {
  const response = await request("https://github.com/kawser0x?tab=repositories&sort=updated");
  const html = await response.text();
  const repos = [];
  for (const row of html.split("</li>")) {
    const name = row.match(/href="\/kawser0x\/([\w.-]+)"\s+itemprop="name codeRepository"/)?.[1];
    if (!name) continue;
    const date = Date.parse(row.match(/<relative-time datetime="([^"]+)"/)?.[1]);
    if (!Number.isFinite(date)) continue;
    repos.push({
      id: name,
      name,
      link: "https://github.com/kawser0x/" + name,
      date,
      language: row.match(/itemprop="programmingLanguage">([^<]+)/)?.[1],
    });
    if (repos.length === 3) return repos;
  }
  throw new Error("Incomplete GitHub repository listing");
}

async function github() {
  const response = await request(
    "https://api.github.com/users/kawser0x/repos?type=owner&sort=updated&direction=desc&per_page=3",
  ).catch(() => null);
  if (!response) return repositoryListing();
  const repos = await response.json();
  return repos.map((repo) => ({
    id: repo.id,
    name: repo.name,
    link: repo.html_url,
    date: Date.parse(repo.updated_at),
    description: repo.description,
    language: repo.language,
    stars: repo.stargazers_count,
    forks: repo.forks_count,
  }));
}

async function contributions(year) {
  const range = year ? `?from=${year}-01-01&to=${year}-12-31` : "";
  const response = await request(
    "https://github.com/users/kawser0x/contributions" + range,
  );
  const html = await response.text();
  // GitHub publishes intensity on each cell and the actual count in its tooltip.
  const counts = new Map();
  for (const [, id, value] of html.matchAll(
    /<tool-tip\b[^>]*\bfor="([^"]+)"[^>]*>\s*(No|[\d,]+) contributions? on /gi,
  )) {
    counts.set(
      id,
      value.toLowerCase() === "no" ? 0 : Number(value.replaceAll(",", "")),
    );
  }
  const days = [];
  for (const [cell, date] of html.matchAll(
    /<td\b[^>]*\bdata-date="(\d{4}-\d{2}-\d{2})"[^>]*>/g,
  )) {
    const count = counts.get(cell.match(/\bid="([^"]+)"/)?.[1]);
    const level = Number(cell.match(/data-level="([0-4])"/)?.[1]);
    if (!Number.isInteger(count) || !Number.isInteger(level))
      throw new Error("Invalid GitHub contribution cell");
    days.push({ date, count, level });
  }
  // The HTML is grouped by weekday, not by week. Reject partial calendars.
  days.sort((a, b) => a.date.localeCompare(b.date));
  if (year) {
    // GitHub includes future cells even when the current year is incomplete.
    const today = new Date().toISOString().slice(0, 10);
    const end = year === today.slice(0, 4) ? today : year + "-12-31";
    while (days.length && days.at(-1).date > end) days.pop();
    if (days[0]?.date !== year + "-01-01" || days.at(-1)?.date !== end)
      throw new Error("Unexpected GitHub calendar range");
  }
  const start = Date.parse(days[0]?.date);
  if (
    (!year && days.length < 365) ||
    days.some((d, i) => Date.parse(d.date) !== start + i * 86400000)
  )
    throw new Error("Incomplete GitHub contribution calendar");
  const total = days.reduce((sum, day) => sum + day.count, 0);
  return { total, days };
}

async function codeforcesData(method) {
  const response = await request(
    "https://codeforces.com/api/user." + method + "?handle=kawser0x",
  );
  const data = await response.json();
  if (data.status !== "OK" || !Array.isArray(data.result))
    throw new Error("Invalid Codeforces response");
  return data.result;
}

async function codeforces() {
  const submissions = await codeforcesData("status");
  const solved = new Set();
  for (const { verdict, problem } of submissions) {
    if (verdict === "OK")
      solved.add(
        [problem.contestId ?? problem.problemsetName, problem.index].join(":"),
      );
  }
  // Space the requests to respect Codeforces' public API limits.
  await new Promise((resolve) => setTimeout(resolve, 2100));
  const contests = await codeforcesData("rating");
  const ratings = contests.map((contest) => contest.newRating);
  if (!ratings.every(Number.isFinite)) throw new Error("Invalid ratings");
  return {
    solved: solved.size,
    ratings,
    submissions: groupSubmissions(submissions),
  };
}

// Each provider has its own cache and shares in-flight requests across visitors.
function cached(load) {
  let lastGood = null;
  let pending;
  let retryAt = 0;
  return async () => {
    if (Date.now() < retryAt) return lastGood && { ...lastGood, stale: true };
    if (lastGood && Date.now() - lastGood.updated < 600000) return lastGood;
    if (!pending) {
      pending = load()
        .then((data) => {
          lastGood = { data, updated: Date.now() };
          return lastGood;
        })
        .catch(() => {
          retryAt = Date.now() + 60000;
          return lastGood && { ...lastGood, stale: true };
        })
        .finally(() => {
          pending = undefined;
        });
    }
    return pending;
  };
}

const readGithub = cached(github);
const calendars = new Map();
const firstGithubYear = 2024;
const readCodeforces = cached(codeforces);

export async function GET(request) {
  const params = new URL(request.url).searchParams;
  const year = params.get("year") ?? "";
  const compact = params.get("summary") === "1";
  const current = new Date().getUTCFullYear();
  const years = Array.from({ length: current - firstGithubYear + 1 }, (_, i) =>
    String(current - i),
  );
  if (year && !years.includes(year))
    return Response.json(
      { error: "Invalid contribution year" },
      { status: 400 },
    );
  if (!calendars.has(year))
    calendars.set(
      year,
      cached(() => contributions(year)),
    );
  const [github, codeforces, calendar] = await Promise.all([
    compact ? null : readGithub(),
    readCodeforces(),
    calendars.get(year)(),
  ]);
  if (compact) {
    return Response.json({
      calendar: calendar && { ...calendar, data: { total: calendar.data.total } },
      codeforces: codeforces && {
        ...codeforces,
        data: { solved: codeforces.data.solved, ratings: codeforces.data.ratings },
      },
    }, { headers: { "Cache-Control": "no-store" } });
  }
  return Response.json(
    { github, codeforces, calendar, years },
    { headers: { "Cache-Control": "no-store" } },
  );
}
