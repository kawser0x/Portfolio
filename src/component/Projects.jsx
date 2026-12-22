import Link from "next/link";
import Image from "next/image";
import { FiArrowUpRight, FiArrowRight } from "react-icons/fi";
import { projects } from "@/projects";
import { TechnologyTags } from "./TechnologyIcon";

export function Preview({ project, large = false, eager = false }) {
  if (project.logo) {
    return (
      <div className={"project-logo " + project.slug}>
        <Image
          src={"/" + project.slug + ".png"}
          alt={project.title + " logo"}
          width={320}
          height={320}
          sizes={large ? "260px" : "160px"}
          loading={large || eager ? "eager" : "lazy"}
        />
      </div>
    );
  }
  return (
    <div className={"preview " + project.slug}>
      <Image
        src={"/" + project.image + ".png"}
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
  const visibleProjects = standalone ? projects : projects.slice(0, 3);
  return (
    <section className="section wrap" id="projects">
      <div className="section-head">
        <div>
          <div className="eyebrow">Portfolio</div>
          <Heading>{standalone ? "All projects" : "Latest projects"}</Heading>
        </div>
        {standalone ? (
          <a
            className="text-link"
            href="https://github.com/kawser0x?tab=repositories"
          >
            View GitHub <FiArrowUpRight />
          </a>
        ) : (
          <Link className="text-link" href="/projects">
            View all projects <FiArrowRight />
          </Link>
        )}
      </div>
      <div className="projects">
        {visibleProjects.map((p) => (
          <article key={p.slug} className="project">
            <Preview project={p} eager={standalone} />
            <div className="project-info">
              <h3>
                {p.title}
                {p.team && <span className="team-label">Team project</span>}
              </h3>
              <p>{p.summary}</p>
              <TechnologyTags tags={p.tags} />
              <div className="project-actions">
                <Link
                  className="text-link"
                  aria-label={"Read case study for " + p.title}
                  href={"/projects/" + p.slug}
                >
                  Read case study <FiArrowRight />
                </Link>
                {p.demo && (
                  <a
                    className="text-link"
                    href={p.demo}
                    aria-label={p.title + " live demo"}
                  >
                    Live demo <FiArrowUpRight />
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
