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
import { ChatDemo, ProjectGallery } from "@/component/ProjectMedia";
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
      {p.gallery ? <ProjectGallery slides={p.gallery} /> : p.logo ? <ChatDemo /> : (
        <a className="study-image" href={"/" + p.image + ".png"} target="_blank" rel="noreferrer"
          aria-label={"Open full screenshot of " + p.title}>
          <Preview large project={p} />
        </a>
      )}
      {p.contribution && <>
        <h2>My contribution</h2>
        <p>{p.contribution}</p>
      </>}
      {p.evidence && <div className="evidence">
        {p.evidence.map(([label, path]) => (
          <a key={path} className="text-link" href={`https://github.com/kawser0x/${p.repo}/${path}`}>
            <FiGithub aria-hidden="true" /> {label} <FiArrowUpRight aria-hidden="true" />
          </a>
        ))}
      </div>}
      <h2>The problem</h2>
      <p>{p.problem}</p>
      <h2>How it works</h2>
      <p>{p.decision}</p>
      <ol className="flow" aria-label="Project workflow">
        {p.flow.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
      <div className="architecture">
        <h3>System components</h3>
        <ul>{p.architecture.map((component) => <li key={component}>{component}</li>)}</ul>
      </div>
      <h2>Engineering trade-off</h2>
      <p>{p.tradeoff}</p>
      {p.slug === "eventsphere" && (
        <aside className="study-proof">
          <strong>5 of 5 inventory query checks passed</strong>
          <p>
            I ran the ticket and service availability queries against an
            in-memory SQLite dataset. The checks cover ticket counts, empty
            events, pending and rejected requests, and separate venues.
            MySQL locking and simultaneous bookings still need an integration test.
          </p>
          <Link className="text-link" href="/notes#inventory">Read the test walkthrough <FiArrowRight /></Link>
        </aside>
      )}
      {p.slug === "campuschat" && (
        <Link className="text-link" href="/notes#reconnection">Read the reconnection notes <FiArrowRight /></Link>
      )}
      <h2>Outcome</h2>
      <p>{p.result}</p>
      <h2>{p.slug === "book-hopper" ? "Next improvement" : "Test plan"}</h2>
      <p>{p.next}</p>
      <Link href={"/projects/" + next.slug} className="text-link">
        Next project · {next.title}
        <FiArrowRight />
      </Link>
    </article>
  );
}
