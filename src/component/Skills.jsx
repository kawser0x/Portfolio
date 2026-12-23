import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import TechnologyIcon from "./TechnologyIcon";

const skills = [
  ["Core stack", ["React", "Next.js", "Node.js", "Express", "MongoDB"]],
  ["Languages", ["JavaScript", "TypeScript", "C++", "Python", "C", "Java"]],
  ["Web development", ["HTML", "CSS", "Tailwind CSS", "PHP", "REST APIs", "Socket.IO"]],
  ["Databases", ["MongoDB", "MySQL", "PostgreSQL"]],
  ["Fundamentals", ["Data structures", "Algorithms", "Object-oriented programming", "Networking"]],
  ["Tools", ["Git", "GitHub", "VS Code", "Figma", "IntelliJ IDEA", "Sublime Text"]],
];

export default function Skills({ standalone = false }) {
  const Heading = standalone ? "h1" : "h2";
  return (
    <section className="wrap section" id="skills">
      <div className="eyebrow">Toolkit</div>
      <Heading>Technical skills</Heading>
      <div className="skills">
        {skills.slice(0, standalone ? skills.length : 5).map(([name, items]) => (
          <div key={name}>
            <h3>{name}</h3>
            <ul>
              {items.map((title) => (
                <li key={title}>
                  <TechnologyIcon name={title} />
                  {title}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      {!standalone && <Link className="text-link skills-more" href="/skills">All skills and tools <FiArrowRight /></Link>}
    </section>
  );
}
