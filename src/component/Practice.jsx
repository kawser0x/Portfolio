"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { FiArrowRight, FiArrowUpRight, FiBook, FiGitBranch, FiStar } from "react-icons/fi";
import { FaGithub } from "react-icons/fa";
import { codeforces } from "./Links";
import ContributionCalendar from "./ContributionCalendar";
import { submissionCalendar } from "@/submissions";

const snapshot = {
  solved: 106,
  ratings: [366, 613, 790, 961, 998, 975, 1188, 1088, 1105, 1068, 1016, 999],
};
const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});
const lastChecked = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "UTC",
});

function useActivity(year, compact = false) {
  const [activity, setActivity] = useState(null);
  useEffect(() => {
    const controller = new AbortController();
    let next = 0;
    async function refresh() {
      if (document.hidden || Date.now() < next) return;
      next = Infinity;
      try {
        const response = await fetch(
          compact ? "/api/activity?summary=1" : year ? "/api/activity?year=" + year : "/api/activity",
          {
            signal: controller.signal,
          },
        );
        if (!response.ok) throw new Error();
        const data = await response.json();
        if (controller.signal.aborted) return;
        setActivity((previous) => ({
          github: data.github || asStale(previous?.github),
          years: data.years,
          year,
          calendar:
            data.calendar ||
            (previous?.year === year ? asStale(previous.calendar) : null),
          codeforces: data.codeforces || asStale(previous?.codeforces),
        }));
        const sources = [data.codeforces, data.calendar];
        if (!compact) sources.push(data.github);
        const failed = sources.some(
          (source) => !source || source.stale,
        );
        next = Date.now() + (failed ? 60000 : 600000);
      } catch {
        if (controller.signal.aborted) return;
        setActivity((previous) => ({
          github: asStale(previous?.github),
          years: previous?.years,
          year,
          calendar: previous?.year === year ? asStale(previous.calendar) : null,
          codeforces: asStale(previous?.codeforces),
        }));
        next = Date.now() + 60000;
      }
    }
    function asStale(source) {
      return source && { ...source, stale: true };
    }
    refresh();
    const timer = setInterval(refresh, 30000);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      controller.abort();
      clearInterval(timer);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [year, compact]);
  return activity;
}

function Updated({ source }) {
  return (
    <small className="updated">
      {source.stale ? "Last available" : "Checked"}{" "}
      {lastChecked.format(source.updated)} UTC
    </small>
  );
}

function YearSelector({ label, year, years, onChange, defaultLabel }) {
  return (
    <select
      aria-label={label}
      value={year}
      onChange={(event) => onChange(event.target.value)}
    >
      <option value="">{defaultLabel}</option>
      {years.map((value) => (
        <option key={value}>{value}</option>
      ))}
    </select>
  );
}

function GithubActivity({ activity, year, setYear }) {
  const source = activity?.github;
  const loading = !activity;
  const changing = activity?.year !== year;
  const calendar = changing ? null : activity.calendar;
  return (
    <section className="wrap section" id="github">
      <div className="github-heading">
        <div>
          <div className="eyebrow">Open development</div>
          <h2>GitHub activity</h2>
        </div>
        <a className="text-link" href="https://github.com/kawser0x">
          kawser0x on GitHub <FiArrowUpRight />
        </a>
      </div>
      <div className="calendar-panel" aria-busy={changing}>
        <div className="calendar-head">
          <h3>GitHub contributions</h3>
          {activity?.years && (
            <YearSelector
              label="GitHub contribution period"
              year={year}
              years={activity.years}
              onChange={setYear}
              defaultLabel="Last 12 months"
            />
          )}
        </div>
        {calendar ? (
          <>
            <ContributionCalendar
              key={year}
              data={calendar.data}
              period={year ? "in " + year : "in the last year"}
            />
            <Updated source={calendar} />
          </>
        ) : (
          <p>
            {changing
              ? "Loading contributions…"
              : "Contribution calendar temporarily unavailable."}
          </p>
        )}
      </div>
      <div className="split repositories">
        <div className="repo-intro">
          <svg className="branch-art" viewBox="0 0 180 120" fill="none" aria-hidden="true">
            <g stroke="currentColor" strokeWidth="2">
              <path d="M8 24H180M52 24C86 24 72 68 110 68H180M110 68C144 68 128 106 168 106H180" />
              <circle cx="52" cy="24" r="6" fill="var(--panel)" />
              <circle cx="142" cy="24" r="6" fill="var(--panel)" />
              <circle cx="110" cy="68" r="6" fill="currentColor" />
              <circle cx="168" cy="106" r="6" fill="var(--panel)" />
            </g>
          </svg>
          <div className="repo-owner"><FaGithub aria-hidden="true" /> @kawser0x</div>
          <h3>Recent repositories</h3>
          <p>Explore my three most recently updated public repositories on GitHub.</p>
          <a className="text-link" href="https://github.com/kawser0x?tab=repositories">
            View all repositories <FiArrowUpRight aria-hidden="true" />
          </a>
        </div>
        <div className="feed" aria-busy={loading}>
          {source?.data.length ? (
            <ul>
              {source.data.map((repo) => (
                <li key={repo.id}>
                  <a href={repo.link}>
                    <FiBook aria-hidden="true" />
                    <div>
                      <strong>{repo.name}</strong>
                      {repo.description && <span>{repo.description}</span>}
                      <div className="repo-meta">
                        {repo.language && <span>{repo.language}</span>}
                        {repo.stars != null && <span>
                          <FiStar aria-hidden="true" />
                          {repo.stars} {repo.stars === 1 ? "star" : "stars"}
                        </span>}
                        {repo.forks != null && <span>
                          <FiGitBranch aria-hidden="true" />
                          {repo.forks} {repo.forks === 1 ? "fork" : "forks"}
                        </span>}
                      </div>
                    </div>
                    <time dateTime={new Date(repo.date).toISOString()}>
                      Updated {dateFormat.format(repo.date)}
                    </time>
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p>
              {loading
                ? "Loading repositories…"
                : source
                  ? "No public repositories."
                  : "GitHub repositories are temporarily unavailable."}
            </p>
          )}
          {source && <Updated source={source} />}
        </div>
      </div>
    </section>
  );
}

function RatingChart({ ratings }) {
  const recent = ratings.slice(-30);
  if (!recent.length) return <p>No rated contests yet.</p>;
  const min = Math.min(...recent),
    max = Math.max(...recent);
  const points = recent.map((rating, index) => ({
    x: recent.length === 1 ? 225 : 5 + (440 * index) / (recent.length - 1),
    y: max === min ? 50 : 92 - (84 * (rating - min)) / (max - min),
    rating,
  }));
  return (
    <svg
      viewBox="0 0 450 100"
      role="img"
      aria-label={"Recent ratings by contest: " + recent.join(", ")}
    >
      <path
        d="M5 16 H445 M5 50 H445 M5 84 H445"
        stroke="var(--line)"
        strokeDasharray="4 4"
      />
      <polyline
        points={points.map(({ x, y }) => [x, y].join(",")).join(" ")}
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
      />
      {points.map(({ x, y, rating }, i) => (
        <circle key={i} cx={x} cy={y} r="4" fill="currentColor">
          <title>{`Contest ${ratings.length - recent.length + i + 1} · ${rating}`}</title>
        </circle>
      ))}
    </svg>
  );
}

function SubmissionHeatmap({ source, loading }) {
  const [year, setYear] = useState("");
  const history = source?.data?.submissions;
  const years = history
    ? [
        ...new Set(
          [history.today, ...Object.keys(history.counts)].map((date) =>
            date.slice(0, 4),
          ),
        ),
      ]
        .sort()
        .reverse()
    : [];
  const calendar = history && submissionCalendar(history, year);
  return (
    <div
      className="calendar-panel submissions"
      id="submissions"
      aria-busy={loading}
    >
      <div className="calendar-head">
        <h3>Codeforces submissions</h3>
        {history && (
          <YearSelector
            label="Submission period"
            year={year}
            years={years}
            onChange={setYear}
            defaultLabel="Last 365 days"
          />
        )}
      </div>
      {calendar ? (
        <>
          <ContributionCalendar
            key={year}
            data={calendar}
            unit="submission"
            platform="Codeforces"
            period={year ? "in " + year : "in the last year"}
          />
          <div className="submission-summary">
            <span>
              Active days <strong>{calendar.active}</strong>
            </span>
            <span>
              Longest streak{" "}
              <strong>
                {calendar.longest} {calendar.longest === 1 ? "day" : "days"}
              </strong>
            </span>
            <small>All attempts · Bangladesh time</small>
          </div>
          <Updated source={source} />
        </>
      ) : (
        <p>
          {loading
            ? "Loading submissions…"
            : "Submission history is temporarily unavailable."}
        </p>
      )}
    </div>
  );
}

export function ActivitySummary() {
  const activity = useActivity("", true);
  const calendar = activity?.calendar;
  const contests = activity?.codeforces;
  const stats = contests?.data;
  const missing = activity ? "Unavailable" : "…";
  return (
    <section className="wrap section activity-summary" id="github">
      <div className="github-heading">
        <div>
          <div className="eyebrow">GitHub &amp; Codeforces</div>
          <h2>Programming activity</h2>
        </div>
        <Link href="/about#github" className="text-link">
          View activity history <FiArrowRight />
        </Link>
      </div>
      <dl aria-busy={!activity}>
        <div><dt>GitHub contributions · 12 months</dt><dd>{calendar?.data.total ?? missing}</dd></div>
        <div><dt>Problems solved</dt><dd>{stats?.solved ?? missing}</dd></div>
        <div><dt>Rated contests</dt><dd>{stats?.ratings.length ?? missing}</dd></div>
        <div><dt>Peak rating</dt><dd>{stats?.ratings.length ? Math.max(...stats.ratings) : missing}</dd></div>
      </dl>
      {(calendar?.stale || contests?.stale) && <small>Showing the last available figures.</small>}
    </section>
  );
}

export default function Practice() {
  const [year, setYear] = useState("");
  const activity = useActivity(year);
  useEffect(() => {
    // Preserve direct links while the GitHub calendar above fills in and wraps.
    const hash = window.location.hash;
    if (hash !== "#practice" && hash !== "#submissions") return;
    const target = document.querySelector(hash);
    const observer = new ResizeObserver(() => {
      if (window.location.hash === hash) {
        target?.scrollIntoView({ behavior: "instant" });
      }
    });
    observer.observe(document.getElementById("github"));
    const stop = () => observer.disconnect();
    const events = [
      "wheel",
      "touchstart",
      "keydown",
      "pointerdown",
      "hashchange",
    ];
    events.forEach((event) =>
      window.addEventListener(event, stop, { once: true }),
    );
    return () => {
      stop();
      events.forEach((event) => window.removeEventListener(event, stop));
    };
  }, []);
  const source = activity?.codeforces;
  const { ratings, solved } = source?.data ?? snapshot;
  return (
    <>
      <GithubActivity activity={activity} year={year} setYear={setYear} />
      <section className="wrap section" id="practice">
        <div className="split">
          <div>
            <div className="eyebrow">Competitive programming</div>
            <h2>Problem solving</h2>
            <p>
              I practice in C++ on Codeforces, working through problems in math,
              greedy algorithms and string processing.
            </p>
            <a className="text-link" href={codeforces}>
              kawser0x on Codeforces <FiArrowUpRight />
            </a>
          </div>
          <div className="chart">
            <dl>
              {[
                [solved, "Problems solved"],
                [ratings.length, "Rated contests"],
                [ratings.length ? Math.max(...ratings) : "—", "Peak rating"],
                [ratings.at(-1) ?? "—", "Latest rating"],
              ].map(([value, label]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            <RatingChart ratings={ratings} />
            <a href={codeforces + "#rating"}>
              {ratings.length > 30
                ? "Last 30 rated contests"
                : "Rating history"}{" "}
              <FiArrowUpRight />
            </a>
            {source ? (
              <Updated source={source} />
            ) : (
              <small className="updated">
                December 2026 snapshot ·{" "}
                {activity ? "Live data unavailable" : "Checking for updates…"}
              </small>
            )}
          </div>
        </div>
        <SubmissionHeatmap source={source} loading={!activity} />
      </section>
    </>
  );
}
