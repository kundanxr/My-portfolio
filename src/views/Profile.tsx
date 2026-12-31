import Image from "next/image";
import { Link } from "react-router";
import { ArrowDown, ArrowUpRight, Plus } from "lucide-react";
import { profile } from "@/content/profile";
import { projects, projectUrl } from "@/content/projects";
import { Mark, ResumeLink, Scribble } from "@/components/Elements";
import { Portrait } from "@/components/Portrait";
import { SelectedWork } from "./Work";

function Hero() {
  return (
    <section className="hero wrap" aria-labelledby="intro">
      <div className="hero-copy">
        <h1 className="hero-title" id="intro">
          <span>I design digital</span>{" "}
          <span>products that</span>{" "}
          <span>feel <em>human.<Scribble /></em></span>
        </h1>
        <p className="hero-intro">
          Hi, I’m <strong>{profile.name}</strong>, a {profile.title}{profile.location && ` based in ${profile.location}`}.{" "}
          {profile.introduction}
        </p>
        <div className="hero-actions">
          <Link className="action" to="#selected-work">
            Explore my work <ArrowDown size={19} aria-hidden="true" />
          </Link>
          <Link to="/contact/" className="text-link">
            Get in touch <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>
        {profile.availability && <p className="availability">{profile.availability}</p>}
      </div>
      <Portrait />
    </section>
  );
}

const practices = [
  {
    title: "Research & strategy",
    skills: "User research, product strategy, usability testing",
    note: "I separate what’s known from what needs testing. For Pace, that means asking someone to explain a number, not just find it.",
    example: projects[0],
    section: "research",
  },
  {
    title: "Structure & flow",
    skills: "Information architecture, user flows, wireframing",
    note: "I sketch different paths through the same task. For Ridge, I put time before distance to see how that would change the first decision.",
    example: projects[1],
    section: "exploration",
  },
  {
    title: "Interface & systems",
    skills: "Visual design, design systems, accessibility",
    note: "A component needs to work beyond the perfect example. The width check in Forma accounts for missing values, units and a chair that’s just too wide.",
    example: projects[2],
    section: "visual",
  },
  {
    title: "Interaction & prototyping",
    skills: "Interaction design, prototyping, microinteractions",
    note: "I prototype the part that’s hard to explain in a still. Try changing the cash buffer in Pace and watch what happens to the estimate.",
    example: projects[0],
    section: "prototype",
  },
];

function Approach() {
  return (
    <section className="approach">
      <div className="wrap">
        <div className="eyebrow"><Mark /> Design philosophy</div>
        <h2 className="statement">Good design starts with a <em>better question.</em></h2>
        <div className="approach-grid grid-system">
          <div>
            <h3 className="subheading">How I work</h3>
            <p className="body-copy">{profile.philosophy}</p>
          </div>
          <div className="expertise">
            {practices.map(({ title, skills, note, example, section }) => (
              <details key={title} name="practice">
                <summary>{title} <Plus size={22} aria-hidden="true" /></summary>
                <div className="detail-body">
                  <p>{skills}</p>
                  <p className="body-copy">{note}</p>
                  <Link to={`${projectUrl(example)}#${section}`} className="text-link">
                    See the {example.name} example <ArrowUpRight size={17} aria-hidden="true" />
                  </Link>
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function AboutPreview() {
  return (
    <section className="about-preview wrap grid-system">
      <figure className="about-print">
        <div>
          <Image src={profile.sketch} loading="lazy" width={768} height={810} alt={`An ink study of ${profile.name} smiling`} />
        </div>
        {profile.sample && <figcaption className="sample-note">Sample profile · Generated portrait</figcaption>}
      </figure>
      <div className="about-preview-copy">
        <div className="eyebrow"><Mark /> About me</div>
        <h2 className="section-title">A little more <em>human.</em></h2>
        <p className="body-copy">{profile.bio}</p>
        <p className="body-copy">{profile.interests}</p>
        <Link className="text-link" to="/about/">More about me <ArrowUpRight size={18} aria-hidden="true" /></Link>
      </div>
    </section>
  );
}

export function Home() {
  return (
    <>
      <Hero />
      <SelectedWork />
      <Approach />
      <AboutPreview />
    </>
  );
}

export function About() {
  return (
    <>
      <section className="about-hero wrap grid-system">
        <div>
          <div className="eyebrow"><Mark /> About me</div>
          <h1 className="display">Hi, I’m <em>{profile.name.split(" ")[0]}.</em></h1>
          <p className="lede">{profile.bio}</p>
          <p className="body-copy">{profile.interests}</p>
          <div className="hero-actions">
            <Link to="/contact/" className="action">Get in touch <ArrowUpRight size={18} aria-hidden="true" /></Link>
            <ResumeLink />
          </div>
        </div>
        <figure className="relative">
          <Portrait />
          {profile.sample && <figcaption className="sample-note text-center">Sample biography and AI-generated portrait</figcaption>}
        </figure>
      </section>
      <Approach />
      <section className="about-interests wrap grid-system">
        <h2 className="section-title">Outside the <em>brief.</em></h2>
        <div>
          <p className="lede">
            How much personality can one letter carry? Can a tiny movement make an action easier to understand?
            I keep a playground for questions that fit into an afternoon.
          </p>
          <Link to="/playground/" className="text-link">Visit the playground <ArrowUpRight size={18} aria-hidden="true" /></Link>
        </div>
      </section>
    </>
  );
}
