import { profile } from "./profile";
import { projects, projectUrl } from "./projects";

export const pages: Record<string, { title: string; description: string }> = {
  "/": {
    title: `${profile.name} — ${profile.title}`,
    description: "A UX/UI and product design portfolio exploring everyday decisions through interactive prototypes, case studies and visual experiments.",
  },
  "/work/": {
    title: `Selected work — ${profile.name}`,
    description: "Explore product design concepts for everyday money, planning a hike and shopping for a small space.",
  },
  "/about/": {
    title: `About — ${profile.name}`,
    description: `The questions, interests and design process behind ${profile.name}’s work.`,
  },
  "/playground/": {
    title: `Design playground — ${profile.name}`,
    description: "Hands-on experiments in variable typography, interaction design and generative graphics.",
  },
  "/contact/": {
    title: `Contact — ${profile.name}`,
    description: `Get in touch with ${profile.name} about a product design role or project.`,
  },
  ...Object.fromEntries(projects.map((project) => [
    projectUrl(project),
    { title: `${project.name} case study — ${profile.name}`, description: project.brief },
  ])),
};
