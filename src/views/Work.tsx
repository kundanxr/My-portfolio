import { useState } from "react";
import { ArrowUpRight, LayoutGrid, Rows2 } from "lucide-react";
import { Link } from "react-router";
import { projects, projectUrl, type Project } from "@/content/projects";
import { ProjectArt } from "@/components/ProjectArt";

function ProjectEntry({ project, home }: { project: Project; home: boolean }) {
  const Heading = home ? "h3" : "h2";
  return (
    <article className="work-entry">
      <Link to={projectUrl(project)} className="project-link" aria-label={`View case study: ${project.name}`}>
        <ProjectArt project={project} />
        <div className="project-meta">
          <div className="project-heading">
            <Heading>{project.name}</Heading>
            <span>Concept · {project.year}</span>
          </div>
          <p>{project.summary}</p>
          <p className="project-scope">{project.industry} · {project.type} · {project.role}</p>
          <p className="project-skills">{project.skills.join(", ")}</p>
          <span className="text-link">View case study <ArrowUpRight size={17} aria-hidden="true" /></span>
        </div>
      </Link>
    </article>
  );
}

function ProjectIndex({ home = false, list = false }: { home?: boolean; list?: boolean }) {
  return (
    <div className={list ? "work-list" : "work-grid"} id="project-index">
      {projects.map((project) => <ProjectEntry key={project.slug} project={project} home={home} />)}
    </div>
  );
}

export function SelectedWork() {
  return (
    <section id="selected-work" aria-labelledby="work-title" className="wrap work-section" tabIndex={-1}>
      <div className="work-head">
        <h2 id="work-title">
          Selected work <sup>({String(projects.length).padStart(2, "0")})</sup>
        </h2>
        <Link to="/work/" className="text-link">View all work <ArrowUpRight size={18} aria-hidden="true" /></Link>
      </div>
      <ProjectIndex home />
    </section>
  );
}

export function Work() {
  const [list, setList] = useState(false);
  return (
    <div className="work-section wrap">
      <div className="inner-lead">
        <h1 className="display">Selected <em>work.</em></h1>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <p className="lede">
            Three self-directed concepts. Each explores one everyday decision, with a prototype to try and a question still to test.
          </p>
          <div className="view-switch" role="group" aria-label="Project layout">
            <button type="button" className="press" onClick={() => setList(false)} aria-pressed={!list} aria-controls="project-index">
              <LayoutGrid size={18} aria-hidden="true" /> Gallery
            </button>
            <button type="button" className="press" onClick={() => setList(true)} aria-pressed={list} aria-controls="project-index">
              <Rows2 size={18} aria-hidden="true" /> List
            </button>
          </div>
        </div>
      </div>
      <ProjectIndex list={list} />
    </div>
  );
}
