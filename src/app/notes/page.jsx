import Link from "next/link";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { FiArrowRight } from "react-icons/fi";

export const metadata = {
  title: "Engineering notes",
  description: "Short technical notes on booking inventory, SQL tests and reconnecting a chat client.",
};

export default async function Notes() {
  const source = await readFile(join(process.cwd(), "public/examples/booking-inventory.test.mjs"), "utf8");
  return (
    <div className="section wrap study notes">
      <div className="eyebrow">From my projects</div>
      <h1>Engineering notes</h1>
      <div className="row">
        <a className="text-link" href="#inventory">Booking inventory</a>
        <a className="text-link" href="#reconnection">Chat reconnection</a>
      </div>
      <article id="inventory">
        <h2>When does a booking take up space?</h2>
        <p>
          A concert has tickets. A venue has dates. Both accept reservations,
          but they answer different questions. For a concert I need to know
          how many seats remain. For a venue I need to know if someone has
          already reserved that day.
        </p>
        <p>
          EventSphere counts pending, confirmed and completed bookings as
          occupied. Consider a class with ten places. Two pending tickets,
          three confirmed tickets and one completed ticket consume six places.
          Eight cancelled tickets leave that total unchanged.
        </p>
        <div className="study-proof">
          <h3>Reproduce the inventory checks</h3>
          <p>
            I used the two SQL filters from the booking repository with a
            small SQLite fixture. All five checks passed. The class counted
            six tickets and an empty event counted zero. A pending reservation
            held the hall on December 25. A rejected one left December 26 free,
            and a different hall remained available on December 25.
          </p>
          <details>
            <summary>View the five SQL tests</summary>
            <pre><code>{source}</code></pre>
          </details>
          <p>Save the code as <code>booking-inventory.test.mjs</code> and run it with Node.js 22.13 or later.</p>
          <code>node --test booking-inventory.test.mjs</code>
        </div>
        <p>
          These checks exercise the SQL filters in isolation. Two simultaneous
          requests could each see the last seat before either writes. The PHP
          repository locks the event row inside a transaction. I would verify
          that lock with two independent MySQL connections competing for one seat.
        </p>
        <Link className="text-link" href="/projects/eventsphere">EventSphere case study <FiArrowRight /></Link>
      </article>
      <article id="reconnection">
        <h2>What a chat client misses when Wi-Fi drops</h2>
        <p>
          In CampusChat a browser sends a message over HTTP. The Python server
          stores it in SQLite and sends an event to the other browser. That
          browser then requests the conversation. The distinction matters when
          a phone disconnects between the database write and the notification.
        </p>
        <p>
          Suppose the phone has seen message 41. While it is offline, the
          laptop sends 42 and 43. If the phone waits for the next notification,
          the conversation might look unchanged until somebody sends 44.
        </p>
        <h3>How I would test recovery</h3>
        <p>
          Disconnect the phone after 41, send two messages, then reconnect
          without sending another. Check that both arrive in order. Repeat the
          reconnect and check for duplicates. One possible recovery strategy
          is to fetch messages after the last stored ID and merge by ID.
        </p>
        <Link className="text-link" href="/projects/campuschat">Try the browser simulation <FiArrowRight /></Link>
      </article>
    </div>
  );
}
