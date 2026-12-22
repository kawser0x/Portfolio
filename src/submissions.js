const dayLength = 86_400_000;
const localDate = new Intl.DateTimeFormat("sv-SE", {
  timeZone: "Asia/Dhaka",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

export function groupSubmissions(submissions, now = Date.now()) {
  const counts = {};
  for (const submission of submissions) {
    const date = localDate.format(submission.creationTimeSeconds * 1000);
    counts[date] = (counts[date] ?? 0) + 1;
  }
  return { today: localDate.format(now), counts };
}

// Use UTC arithmetic on the local date strings so visitors see the same days.
export function submissionCalendar({ today, counts }, year) {
  const end = Date.parse(today);
  const start = year ? Date.parse(year + "-01-01") : end - 364 * dayLength;
  const last = year ? Math.min(end, Date.parse(year + "-12-31")) : end;
  const days = [];
  let total = 0;
  let active = 0;
  let streak = 0;
  let longest = 0;
  for (let time = start; time <= last; time += dayLength) {
    const date = new Date(time).toISOString().slice(0, 10);
    const count = counts[date] ?? 0;
    total += count;
    if (count) active++;
    streak = count ? streak + 1 : 0;
    longest = Math.max(longest, streak);
    const level = count >= 8 ? 4 : count >= 4 ? 3 : count >= 2 ? 2 : count;
    days.push({ date, count, level });
  }
  return { total, days, active, longest };
}
