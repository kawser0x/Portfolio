import Image from "next/image";
import { FaStripeS } from "react-icons/fa";
import { FiServer } from "react-icons/fi";
import {
  SiBetterauth,
  SiExpress,
  SiGithub,
  SiNextdotjs,
  SiSublimetext,
  SiSocketdotio,
  SiSqlite,
} from "react-icons/si";

const logos = {
  React: "react",
  "Next.js": SiNextdotjs,
  "Tailwind CSS": "tailwindcss",
  HTML: "html5",
  CSS: "css3",
  "Node.js": "nodejs",
  Express: SiExpress,
  PHP: "php",
  "REST APIs": FiServer,
  MongoDB: "mongodb",
  MySQL: "mysql",
  PostgreSQL: "postgresql",
  JavaScript: "javascript",
  TypeScript: "typescript",
  C: "c",
  "C++": "cplusplus",
  Python: "python",
  Java: "java",
  Git: "git",
  GitHub: SiGithub,
  "VS Code": "vscode",
  "IntelliJ IDEA": "intellij",
  "Sublime Text": SiSublimetext,
  Figma: "figma",
  Stripe: FaStripeS,
  JWT: "jwt",
  "Better Auth": SiBetterauth,
  Swiper: "swiper",
  "Socket.IO": SiSocketdotio,
  SQLite: SiSqlite,
};

const colors = {
  "REST APIs": "var(--accent)",
  "Sublime Text": "#ff9800",
  Stripe: "#635bff",
  SQLite: "#44a8dc",
};

export default function TechnologyIcon({ name, size = 22 }) {
  const Icon = logos[name];
  if (!Icon) return null;
  return typeof Icon === "string" ? (
    <Image src={`/skills/${Icon}.svg`} alt="" width={size} height={size} />
  ) : (
    <Icon
      aria-hidden="true"
      size={size}
      color={colors[name] ?? "var(--text)"}
    />
  );
}

export function TechnologyTags({ tags }) {
  return (
    <div className="tags">
      {tags.map((name) => (
        <span key={name}>
          <TechnologyIcon name={name} size={16} />
          {name}
        </span>
      ))}
    </div>
  );
}
