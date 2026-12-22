import { FiDownload } from "react-icons/fi";
import { resume } from "./Links";
export default function About({ standalone = false }) {
  const Heading = standalone ? "h1" : "h2";
  return (
    <section className="section wrap split" id="about">
      <div>
        <div className="eyebrow">Background</div>
        <Heading>About me</Heading>
        <p>
          I’m Kawser, a software engineering student in Sylhet, Bangladesh. I
          started with C and competitive programming. Today I build full-stack
          applications and study how databases and APIs behave when people use
          them at the same time.
        </p>
        <a className="text-link" href={resume}>
          Download résumé <FiDownload />
        </a>
      </div>
      <div className="history">
        <div>
          <small>2024 – Present · Independent projects</small>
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
