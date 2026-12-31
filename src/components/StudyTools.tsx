import { useEffect, useRef, useState, type RefObject } from "react";
import { Link } from "react-router";
import { ChevronDown, Expand, X } from "lucide-react";
import { motion, useScroll } from "motion/react";
import type { Project } from "@/content/projects";
import { ProjectArt } from "./ProjectArt";

export function ExpandableArt({ project }: { project: Project }) {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button
        className="expand-art"
        type="button"
        aria-label={`Expand image: ${project.alt}`}
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
      >
        <ProjectArt project={project} eager />
        <span className="round-control"><Expand aria-hidden="true" size={20} /></span>
      </button>
      <dialog className="art-dialog" ref={dialog} aria-label={`${project.name} image viewer`}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <button className="round-control press" aria-label="Close image" type="button" onClick={() => dialog.current?.close()}>
          <X size={24} aria-hidden="true" />
        </button>
        <div className="zoom-content">
          <ProjectArt project={project} />
        </div>
      </dialog>
    </>
  );
}

const contents = [
  ["overview", "Overview"],
  ["challenge", "Challenge"],
  ["research", "Research plan"],
  ["exploration", "Exploration"],
  ["visual", "Visual design"],
  ["prototype", "Prototype"],
  ["evaluation", "Evaluation"],
  ["reflection", "Reflection"],
];

export function StudyContents({ article }: { article: RefObject<HTMLElement | null> }) {
  const [active, setActive] = useState("overview");
  const disclosure = useRef<HTMLDetailsElement>(null);
  const { scrollYProgress } = useScroll({ target: article, offset: ["start start", "end end"] });

  useEffect(() => {
    const sections = contents.map(([id]) => document.getElementById(id));
    function trackSection() {
      let current = "overview";
      for (const section of sections) {
        if (section && section.getBoundingClientRect().top <= Math.max(190, window.innerHeight * .26)) {
          current = section.id;
        }
      }
      setActive(current);
    }
    trackSection();
    window.addEventListener("scroll", trackSection, { passive: true });
    window.addEventListener("resize", trackSection);
    return () => {
      window.removeEventListener("scroll", trackSection);
      window.removeEventListener("resize", trackSection);
    };
  }, []);

  const links = (
    <nav aria-label="Case study contents">
      {contents.map(([id, title]) => (
        <Link
          key={id}
          aria-current={active === id ? "location" : undefined}
          to={`#${id}`}
          onClick={() => {
            if (disclosure.current) disclosure.current.open = false;
          }}
        >
          {title}
        </Link>
      ))}
    </nav>
  );
  return (
    <>
      <motion.div className="reading-progress" aria-hidden="true" style={{ scaleX: scrollYProgress }} />
      <aside className="study-contents">
        <p className="label">In this study</p>
        {links}
        <details ref={disclosure} onKeyDown={(event) => {
          if (event.key === "Escape") {
            event.currentTarget.open = false;
            event.currentTarget.querySelector("summary")?.focus();
          }
        }}>
          <summary>
            <span>In this study</span>
            <span>{contents.find(([id]) => id === active)?.[1]}</span>
            <ChevronDown size={17} aria-hidden="true" />
          </summary>
          {links}
        </details>
      </aside>
    </>
  );
}

function DetailSample({ art, early }: { art: Project["art"]; early: boolean }) {
  if (art === "pace") {
    return (
      <>
        <span>{early ? "Account balance" : "Safe to spend"}</span>
        <strong>{early ? "$2,100.00" : "$1,240.00"}</strong>
        {early ? <span>Checking account</span> : <span>After bills and buffer · Until June 30</span>}
        <span className="sample-rule">{early ? "Recent payments" : "View calculation"}</span>
      </>
    );
  }
  if (art === "ridge") {
    return (
      <>
        <span>{early ? "Recommended" : "Up to 3 hours"}</span>
        <strong>Alpine loop</strong>
        <span>{early ? "6.8 km" : "2 h 40 min · 380 m ascent · Moderate"}</span>
        <span className="sample-rule">{early ? "More info" : "See route details"}</span>
      </>
    );
  }
  return (
    <>
      <span>Lounge chairs</span>
      <strong>The Cove</strong>
      <span>{early ? "Velvet in rust" : "Velvet in rust · 76 cm wide"}</span>
      <span className="sample-rule">{early ? "Specifications" : "Check your space"}</span>
    </>
  );
}

export function Comparison({ project }: { project: Project }) {
  const [early, setEarly] = useState(false);
  return (
    <div className="comparison">
      <div className="view-switch" role="group" aria-label="Compare design iterations">
        <button className="press" type="button" onClick={() => setEarly(true)} aria-pressed={early}>Early idea</button>
        <button className="press" type="button" onClick={() => setEarly(false)} aria-pressed={!early}>Refined layout</button>
      </div>
      <figure className="comparison-grid" data-early={early}>
        <div className="detail-sample"><DetailSample art={project.art} early={early} /></div>
        <figcaption aria-live="polite">
          <span className="label">{early ? "First pass" : "What changed"}</span>
          <p>{early ? project.initial : project.revised}</p>
        </figcaption>
      </figure>
    </div>
  );
}
