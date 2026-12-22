import TechnologyIcon from "./TechnologyIcon";

const skills = [
  ["Frontend", ["React", "Next.js", "Tailwind CSS", "HTML", "CSS"]],
  ["Backend", ["Node.js", "Express", "PHP", "REST APIs"]],
  ["Databases", ["MongoDB", "MySQL", "PostgreSQL"]],
  ["Languages", ["JavaScript", "TypeScript", "C", "C++", "Python", "Java"]],
  ["Tools", ["Git", "GitHub", "VS Code", "IntelliJ IDEA", "Sublime Text", "Figma"]],
];

export default function Skills({ standalone = false }) {
  const Heading = standalone ? "h1" : "h2";
  return (
    <section className="wrap section" id="skills">
      <div className="eyebrow">Toolkit</div>
      <Heading>Technical skills</Heading>
      <div className="skills">
        {skills.map(([name, items]) => (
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
    </section>
  );
}
