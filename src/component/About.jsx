import Link from "next/link";
import { FiDownload, FiArrowRight } from "react-icons/fi";
import { resume } from "./Links";
export default function About({ standalone = false }) {
  const Heading = standalone ? "h1" : "h2";
  return (
    <section className="section wrap split" id="about">
      <div>
        <div className="eyebrow">Background</div>
        <Heading>About me</Heading>
        <p>
          I started programming in C. Competitive programming taught me to
          look for the input that breaks a solution. Now I ask the same
          questions about web apps. What happens when two students book the
          same room, or a phone loses its connection halfway through a chat?
        </p>
        <div className="row">
          <a className="text-link" href={resume}>Download résumé <FiDownload /></a>
          <Link className="text-link" href="/notes">Engineering notes <FiArrowRight /></Link>
        </div>
      </div>
      <div className="history">
        <div>
          <small>2024 – Present · Individual and team projects</small>
          <h3>Full-stack development</h3>
          <p>
            Built 10+ web projects, including a fitness platform with paid
            bookings, a study room scheduler and a digital library.
          </p>
        </div>
        <div>
          <small>2024 – 2028 · Metropolitan University, Sylhet</small>
          <h3>B.Sc. in Software Engineering</h3>
          <p>
            Coursework includes data structures, algorithms, object-oriented
            programming, software architecture and databases.
          </p>
        </div>
        <div>
          <small>Sunamgonj Govt College</small>
          <h3>Higher Secondary Certificate · Science</h3>
        </div>
      </div>
    </section>
  );
}
