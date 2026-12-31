import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Download, type LucideIcon } from "lucide-react";
import { profile } from "@/content/profile";

export function Mark({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 40 40" className={className}>
      <path
        stroke="currentColor"
        strokeWidth="6"
        transform="rotate(9 20 20)"
        d="M20 0V40M0 20H40M5.86 5.86L34.14 34.14M5.86 34.14L34.14 5.86"
      />
    </svg>
  );
}

export function ChangingIcon({ icon: Icon, state, size = 20 }: {
  icon: LucideIcon;
  state: string;
  size?: number;
}) {
  const reduced = useReducedMotion();
  const hidden = reduced ? { opacity: 0 } : { opacity: 0, scale: 0.25, filter: "blur(4px)" };
  return (
    <span aria-hidden="true" className="relative inline-grid shrink-0" style={{ width: size, height: size }}>
      <AnimatePresence initial={false}>
        <motion.span
          className="absolute inset-0"
          key={state}
          initial={hidden}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          exit={hidden}
          transition={{ type: "spring", duration: 0.3, bounce: 0 }}
        >
          <Icon size={size} />
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export function ResumeLink({ nav = false }: { nav?: boolean }) {
  const Icon = nav ? ArrowUpRight : Download;
  const label = `Download résumé (${profile.sample ? "sample PDF" : "PDF"})`;
  return (
    <a href={profile.resume} download className={nav ? "nav-link" : "text-link"} aria-label={label} title={label}>
      {nav ? "Résumé" : "Download résumé"} <Icon aria-hidden="true" size={nav ? 15 : 18} />
    </a>
  );
}

export function Scribble() {
  return (
    <svg aria-hidden="true" className="ink-line" viewBox="0 0 290 24" preserveAspectRatio="none" fill="currentColor">
      <path d="M3 16C49 5 117 1 172 2c49 0 92 3 115 11 2 1 1 2-1 2C201 5 97 7 6 20c-5 1-7-2-3-4Z" />
      <path d="M46 20c53-8 129-12 189-6 3 0 4 1 0 2-69-2-132 1-188 7-4 0-5-2-1-3Z" />
    </svg>
  );
}
