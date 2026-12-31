import { useEffect, useState } from "react";
import { Link } from "react-router";
import { ArrowUp, ArrowUpRight, Check, Copy } from "lucide-react";
import { profile } from "@/content/profile";
import { ChangingIcon, Mark, ResumeLink, Scribble } from "./Elements";

function ContactDetails() {
  const [status, setStatus] = useState<"idle" | "copied" | "manual">("idle");
  useEffect(() => {
    if (status !== "copied") return;
    const reset = window.setTimeout(() => setStatus("idle"), 2400);
    return () => window.clearTimeout(reset);
  }, [status]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setStatus("copied");
    } catch {
      setStatus("manual");
    }
  }

  return (
    <div className="contact-details">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
        <a href={`mailto:${profile.email}`} className="email-link">
          {profile.email}
        </a>
        <button className="copy-email press" type="button" onClick={copy} title="Copy email" aria-label="Copy email">
          <ChangingIcon icon={status === "copied" ? Check : Copy} state={status} />
        </button>
      </div>
      <p className="copy-status" role="status">
        {status === "copied" && "Email copied"}
        {status === "manual" && "Select the address above to copy it manually."}
      </p>
      <div className="flex flex-wrap items-center gap-x-8 gap-y-2">
        {profile.linkedin ? (
          <a className="text-link" href={profile.linkedin} target="_blank" rel="noreferrer">
            LinkedIn <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        ) : (
          <span className="missing-social">LinkedIn (not provided)</span>
        )}
        <ResumeLink />
      </div>
      {profile.sample && (
        <p className="sample-note">Sample profile · The name, portrait, email and résumé are placeholders.</p>
      )}
    </div>
  );
}

function Invitation({ page = false }: { page?: boolean }) {
  const Heading = page ? "h1" : "h2";
  return (
    <section aria-label="Get in touch" className={`invitation wrap ${page ? "contact-page" : ""}`}>
      <div className="flex items-center gap-3">
        <Mark className="size-6" />
        <span className="label">Get in touch</span>
      </div>
      <Heading className="invitation-title">
        {page ? (
          <>Let’s <em>talk.<Scribble /></em></>
        ) : (
          <>Let’s make something<br /> worth <em>using.<Scribble /></em></>
        )}
      </Heading>
      {page && (
        <p className="lede">
          Have a role in mind, a project taking shape, or a question about the work?
          Tell me what you’re working on and where you’d like a hand.
        </p>
      )}
      <ContactDetails />
    </section>
  );
}

export function Contact() {
  return <div className="inverse"><Invitation page /></div>;
}

export function Footer({ compact }: { compact: boolean }) {
  return (
    <footer className="inverse">
      {!compact && <Invitation />}
      <div className="colophon wrap">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <Link to="#top" className="text-link">Back to top <ArrowUp size={17} aria-hidden="true" /></Link>
      </div>
    </footer>
  );
}
