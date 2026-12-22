import Link from "next/link";
import Image from "next/image";
import { FiArrowUpRight, FiArrowRight } from "react-icons/fi";
import { projects } from "@/projects";
import { TechnologyTags } from "./TechnologyIcon";

export function Preview({ project, large = false, eager = false }) {
  return (
    <div className={"preview " + project.slug}>
      <Image
        src={"/" + project.site + ".png"}
        loading={large || eager ? "eager" : "lazy"}
        width={1200}
        height={780}
        alt={
          project.title +
          (project.slug === "book-hopper" ? " banner" : " homepage")
        }
        sizes={
          large
            ? "(max-width: 900px) 94vw, 800px"
            : "(max-width: 740px) 95vw, (max-width: 1050px) 45vw, 380px"
        }
      />
    </div>
  );
}
export default function Projects({ standalone = false }) {
  const Heading = standalone ? "h1" : "h2";
  return (
    <section className="section wrap" id="projects">
      <div className="section-head">
        <div>
          <div className="eyebrow">Portfolio</div>
          <Heading>Featured projects</Heading>
        </div>
        <a
          className="text-link"
          href="https://github.com/kawser0x?tab=repositories"
        >
          View GitHub <FiArrowUpRight />
        </a>
      </div>
      <div className="projects">
        {projects.map((p) => (
          <Link key={p.slug} className="project" href={"/projects/" + p.slug}>
            <Preview project={p} eager={standalone} />
            <div className="project-info">
              <h3>
                {p.title}
                <FiArrowUpRight />
              </h3>
              <p>{p.summary}</p>
              <TechnologyTags tags={p.tags} />
              <span className="text-link">
                Read case study <FiArrowRight />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
