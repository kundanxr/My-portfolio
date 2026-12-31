import Image from "next/image";
import { ShoppingBag } from "lucide-react";
import type { Project } from "@/content/projects";

export function RidgeMark() {
  return (
    <span className="ridge-mark">
      <svg viewBox="0 0 70 52" fill="currentColor" aria-hidden="true">
        <path d="M0 50 26 3h12L12 50ZM18 50 44 3h4l22 47H57L45 24 30 50ZM36 50l9-16 7 16Z" />
      </svg>
      Ridge
    </span>
  );
}

function Storefront({ src }: { src: string }) {
  return (
    <span className="storefront">
      <span className="store-bar">
        <b>Forma</b>
        <span>Collection　　Materials　　Journal</span>
        <span className="flex items-center gap-[.5em]">Bag (0) <ShoppingBag size="1.2em" /></span>
      </span>
      <span className="store-product">
        <span className="store-info">
          <span className="uppercase tracking-[.1em]">Lounge chairs　 /　 01</span>
          <span className="store-title">The Cove<br /><i className="editorial">lounge chair</i></span>
          <span>Natural ash　 /　 Velvet in rust</span>
          <span className="store-colors"><i /><i /><i /></span>
          <span className="store-measure">Width　76 cm <span>Check fit　+</span></span>
        </span>
        <Image width={1280} height={1024} src={src} alt="" />
      </span>
    </span>
  );
}

export function ProjectArt({ project, eager = false }: { project: Project; eager?: boolean }) {
  return (
    <span className={`project-art art-${project.art}`} role="img" aria-label={project.alt}>
      {project.art === "forma" ? (
        <Storefront src={project.image} />
      ) : (
        <Image
          className="art-photo"
          src={project.image}
          alt=""
          width={1280}
          height={1024}
          loading={eager ? "eager" : "lazy"}
        />
      )}
      {project.art === "ridge" && <RidgeMark />}
    </span>
  );
}
