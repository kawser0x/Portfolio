import { XMLParser } from "fast-xml-parser";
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

async function github() {
  const response = await request("https://github.com/kawser0x.atom");
  const parser = new XMLParser({
    ignoreAttributes: false,
    isArray: (_, path) => path === "feed.entry",
  });
  const feed = parser.parse(await response.text()).feed;
  if (!feed?.id) throw new Error("Invalid activity feed");
  const events = [];
  for (const entry of feed.entry ?? []) {
    const link = entry.link?.["@_href"];
    const title = entry.title?.["#text"];
    const date = Date.parse(
      entry.updated.replace(" UTC", "Z").replace(" ", "T"),
    );
    if (
      !link?.startsWith("https://github.com/") ||
      !title ||
      !Number.isFinite(date)
    )
      continue;
    const [, owner, repo] = new URL(link).pathname.split("/");
    // Render only text from the feed. GitHub includes a full HTML fragment per push.
    const quote = entry.content?.["#text"]?.match(
      /<blockquote>([\s\S]*?)<\/blockquote>/i,
    )?.[1];
    const summary = quote
      ?.replace(/<[^>]+>/g, "")
      .replace(/\s+/g, " ")
      .trim()
      .replaceAll("&#39;", "'")
      .replaceAll("&quot;", '"')
      .replaceAll("&amp;", "&");
    events.push({
      id: entry.id,
      link,
      date,
      repo: repo ? owner + "/" + repo : owner,
      text: summary?.slice(0, 140) || title,
    });
    if (events.length === 4) break;
  }
  return events;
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
  const year = new URL(request.url).searchParams.get("year") ?? "";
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
    readGithub(),
    readCodeforces(),
    calendars.get(year)(),
  ]);
  return Response.json(
    { github, codeforces, calendar, years },
    { headers: { "Cache-Control": "no-store" } },
  );
}
