import Link from "next/link";
import { notFound } from "next/navigation";
import {
  FiArrowLeft,
  FiArrowUpRight,
  FiGithub,
  FiArrowRight,
} from "react-icons/fi";
import { projects } from "@/projects";
import { Preview } from "@/component/Projects";
import { TechnologyTags } from "@/component/TechnologyIcon";
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}
async function findProject(params) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();
  return project;
}
export async function generateMetadata({ params }) {
  const p = await findProject(params);
  return { title: p.title + " case study", description: p.summary };
}
export default async function Page({ params }) {
  const p = await findProject(params);
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  return (
    <article className="wrap study section">
      <Link className="text-link" href="/projects">
        <FiArrowLeft /> All projects
      </Link>
      {p.team && <div className="eyebrow">Team project</div>}
      <h1>{p.title}</h1>
      <p>{p.summary}</p>
      <TechnologyTags tags={p.tags} />
      <div className="row">
        {p.demo && (
          <a className="button" href={p.demo}>
            Live demo <FiArrowUpRight />
          </a>
        )}
        <a
          className={p.demo ? "button secondary" : "button"}
          href={"https://github.com/kawser0x/" + p.repo}
        >
          <FiGithub />
          Source code
        </a>
        {p.guide && (
          <a
            className="text-link"
            href={
              "https://github.com/kawser0x/" + p.repo + "/blob/HEAD/" + p.guide
            }
          >
            Local demo guide (Bangla) <FiArrowUpRight />
          </a>
        )}
        {p.server && (
          <a
            className="text-link"
            href={"https://github.com/kawser0x/" + p.server}
          >
            Backend <FiArrowUpRight />
          </a>
        )}
      </div>
      <Preview large project={p} />
      <h2>The problem</h2>
      <p>{p.problem}</p>
      <h2>Design decision</h2>
      <p>{p.decision}</p>
      <ol className="flow">
        {p.flow.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
      <h2>Outcome</h2>
      <p>{p.result}</p>
      <h2>What I’d test next</h2>
      <p>{p.next}</p>
      <Link href={"/projects/" + next.slug} className="text-link">
        Next project · {next.title}
        <FiArrowRight />
      </Link>
    </article>
  );
}
