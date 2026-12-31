import { useRef } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Link, Navigate, useParams } from "react-router";
import { projects, projectUrl, type Project } from "@/content/projects";
import { Comparison, ExpandableArt, StudyContents } from "@/components/StudyTools";
import { ProjectArt } from "@/components/ProjectArt";
import { Prototype } from "@/components/Prototypes";

function Overview({ project }: { project: Project }) {
  const details = [
    ["Role", project.role],
    ["Scope", project.type],
    ["Team", "Solo concept"],
    ["Tools", "React, TypeScript, CSS"],
  ];
  return (
    <header className="study-head" id="overview" tabIndex={-1}>
      <Link to="/work/" className="text-link">
        <ArrowLeft size={18} aria-hidden="true" /> All work
      </Link>
      <div className="study-lead grid-system">
        <div>
          <p className="label">Concept · {project.industry} · {project.year}</p>
          <h1 className="display">{project.name}</h1>
          <p className="lede">{project.brief}</p>
          <dl>
            {details.map(([label, value]) => (
              <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>
          <Link to="#prototype" className="action">Try the prototype <ArrowDown size={18} aria-hidden="true" /></Link>
        </div>
        <ExpandableArt project={project} />
      </div>
      <p className="study-status">
        <strong>Concept in progress.</strong> The prototype uses illustrative data.
        Research, usability testing and launch are still ahead.
      </p>
    </header>
  );
}

function Narrative({ project }: { project: Project }) {
  return (
    <div className="study-story">
      <section id="challenge" tabIndex={-1}>
        <p className="label">01 / The challenge</p>
        <h2>{project.challenge}</h2>
        <p>{project.constraint}</p>
      </section>
      <section id="research" tabIndex={-1}>
        <p className="label">02 / Research plan</p>
        <h2>{project.question}</h2>
        <p>{project.researchPlan}</p>
        <h3>What I’d prioritize</h3>
        <p>{project.priority}</p>
      </section>
      <section id="exploration" tabIndex={-1}>
        <p className="label">03 / Exploration</p>
        <h2>The shortest useful path.</h2>
        <ol className="flow">
          {project.flow.map((step, index) => (
            <li key={step}>
              {index > 0 && <ArrowRight size={20} aria-hidden="true" />}
              {step}
            </li>
          ))}
        </ol>
        <Comparison project={project} />
      </section>
      <section id="visual" tabIndex={-1}>
        <p className="label">04 / Visual design</p>
        <h2>Details that carry meaning.</h2>
        <p>{project.visual}</p>
        <ul aria-label="Interface colors" className="palette">
          {project.palette.map((color) => (
            <li key={color}><span style={{ background: color }} />{color}</li>
          ))}
        </ul>
      </section>
      <section id="prototype" tabIndex={-1}>
        <p className="label">05 / Interactive concept</p>
        <h2>Try it yourself.</h2>
        <p>{project.prototypeTask}</p>
        <Prototype project={project} />
      </section>
      <section id="evaluation" tabIndex={-1}>
        <p className="label">06 / Proposed evaluation</p>
        <h2>What would count as progress?</h2>
        <p>{project.measure}</p>
      </section>
      <section id="reflection" tabIndex={-1}>
        <p className="label">07 / Reflection</p>
        <h2>What I’d revisit.</h2>
        <p>{project.reflection}</p>
      </section>
    </div>
  );
}

export function CaseStudy() {
  const { slug } = useParams();
  const article = useRef<HTMLElement>(null);
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1) return <Navigate to="/work/" replace />;
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  return (
    <div className="wrap">
      <article ref={article} className={`study study-${project.art} relative`}>
        <Overview project={project} />
        <div className="study-body grid-system">
          <StudyContents article={article} />
          <Narrative project={project} />
        </div>
      </article>
      <Link className="next-study" to={projectUrl(next)}>
        <div>
          <span className="label">Next project</span>
          <h2 className="section-title">{next.name} <ArrowUpRight size=".8em" aria-hidden="true" /></h2>
        </div>
        <ProjectArt project={next} />
      </Link>
    </div>
  );
}
