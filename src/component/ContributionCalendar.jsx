"use client";

import { useEffect, useRef, useState } from "react";

const shortMonth = new Intl.DateTimeFormat("en", {
  month: "short",
  timeZone: "UTC",
});
const fullDate = new Intl.DateTimeFormat("en-GB", {
  dateStyle: "medium",
  timeZone: "UTC",
});

function describe(day, unit) {
  return (
    day.count +
    " " +
    unit +
    (day.count === 1 ? "" : "s") +
    " on " +
    fullDate.format(Date.parse(day.date))
  );
}

export default function ContributionCalendar({
  data: { days, total },
  unit = "contribution",
  platform = "GitHub",
  period = "in the last year",
}) {
  const container = useRef(null);
  const [width, setWidth] = useState(0);
  const [selected, setSelected] = useState(null);
  const [hovered, setHovered] = useState(null);
  useEffect(() => {
    const observer = new ResizeObserver(([entry]) =>
      setWidth(entry.contentRect.width),
    );
    observer.observe(container.current);
    return () => observer.disconnect();
  }, []);

  const offset = new Date(days[0].date).getUTCDay();
  const weeks = Math.ceil((days.length + offset) / 7);
  const bands = width
    ? Math.ceil(weeks / Math.max(1, Math.floor((width - 34) / 16)))
    : 1;
  // Keep cells compact when the selected year has only a few weeks so far.
  const columns = Math.max(Math.ceil(weeks / bands), Math.floor(width / 32));
  const active = days.findIndex((day) => day.date === selected);
  const tabStop = active < 0 ? days.length - 1 : active;
  const detail = days.find((day) => day.date === (hovered ?? selected));

  function move(event, index) {
    const shift = { ArrowUp: -1, ArrowDown: 1, ArrowLeft: -7, ArrowRight: 7 }[
      event.key
    ];
    if (shift === undefined) return;
    event.preventDefault();
    const next = container.current.querySelector(
      '[data-index="' + (index + shift) + '"]',
    );
    if (next) {
      setHovered(null);
      next.focus();
    }
  }

  return (
    <div className="calendar" ref={container}>
      <div className="calendar-head">
        <h3>
          {total.toLocaleString("en-US")} {unit}
          {total === 1 ? "" : "s"} {period}
        </h3>
        <div className="legend">
          Less{" "}
          {[0, 1, 2, 3, 4].map((level) => (
            <i key={level} data-level={level} />
          ))}{" "}
          More
        </div>
      </div>
      <div className="calendar-readout" aria-live="polite">
        {detail
          ? describe(detail, unit)
          : "Select a day to see its " + unit + "s"}
      </div>
      <div
        role="group"
        aria-label={`Daily ${platform} ${unit}s. Use the arrow keys to explore dates.`}
        onMouseLeave={() => setHovered(null)}
      >
        {Array.from({ length: bands }, (_, band) => {
          const start = band * columns * 7 - offset;
          return (
            <div
              className="calendar-row"
              key={band}
              style={{ "--weeks": columns }}
            >
              <div className="weekdays" aria-hidden="true">
                <span>Mon</span>
                <span>Wed</span>
                <span>Fri</span>
              </div>
              {Array.from({ length: columns }, (_, column) => {
                const first = start + column * 7;
                const week = days.slice(Math.max(0, first), first + 7);
                if (!week.length) return null;
                const monthStart = week.find((day) => day.date.endsWith("-01"));
                const label =
                  monthStart ||
                  (column === 0 && new Date(week[0].date).getUTCDate() <= 8
                    ? week[0]
                    : null);
                return (
                  <div className="week" key={column}>
                    <span aria-hidden="true">
                      {label && column < columns - 1
                        ? shortMonth.format(Date.parse(label.date))
                        : ""}
                    </span>
                    {week.map((day, j) => {
                      const index = Math.max(0, first) + j;
                      const text = describe(day, unit);
                      return (
                        <button
                          type="button"
                          key={day.date}
                          data-index={index}
                          data-level={day.level}
                          style={{ gridRow: 2 + ((index + offset) % 7) }}
                          tabIndex={index === tabStop ? 0 : -1}
                          aria-label={text}
                          aria-pressed={selected === day.date}
                          onMouseEnter={() => setHovered(day.date)}
                          onFocus={() => setSelected(day.date)}
                          onClick={() => {
                            setHovered(null);
                            setSelected(day.date);
                          }}
                          onKeyDown={(event) => move(event, index)}
                        />
                      );
                    })}
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>
    </div>
  );
}
