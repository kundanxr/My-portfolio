import { useEffect, useRef, useState } from "react";
import { Link, NavLink, Outlet, ScrollRestoration, useLocation } from "react-router";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { pages } from "@/content/pages";
import { profile } from "@/content/profile";
import { ChangingIcon, Mark, ResumeLink } from "./Elements";
import { Footer } from "./Contact";

const navigation = [
  { to: "/work", label: "Work" },
  { to: "/about", label: "About" },
  { to: "/playground", label: "Playground" },
];

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const { pathname } = useLocation();

  useEffect(() => {
    function update() { setScrolled(window.scrollY > 12); }
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    function outside(event: Event) {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  return (
    <header className="site-header" ref={header} data-scrolled={scrolled} data-open={open}>
      <div className="wrap header-inner">
        <Link
          to="/"
          className="brand"
          aria-label={`${profile.name}, home${profile.sample ? " (sample profile)" : ""}`}
          onClick={() => setOpen(false)}
        >
          <Mark className="brand-mark" />
          {profile.name}
        </Link>
        <button
          type="button"
          className="menu-toggle press"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-controls="site-nav"
          aria-expanded={open}
          ref={toggle}
          onClick={() => setOpen(!open)}
        >
          <ChangingIcon icon={open ? X : Menu} state={open ? "close" : "menu"} size={24} />
        </button>
        <nav id="site-nav" className="site-nav" aria-label="Main">
          {navigation.map(({ to, label }) => (
            <NavLink key={to} to={`${to}/`} className="nav-link" onClick={() => setOpen(false)}>
              {label}
            </NavLink>
          ))}
          <ResumeLink nav />
        </nav>
        <NavLink className="action action-small action-ink" to="/contact/" onClick={() => setOpen(false)}>
          Let’s talk <ArrowUpRight size={18} aria-hidden="true" />
        </NavLink>
      </div>
    </header>
  );
}

export function SiteLayout() {
  const { pathname, hash, key } = useLocation();
  const lastPath = useRef(pathname);
  const main = useRef<HTMLElement>(null);
  const page = pathname.endsWith("/") ? pathname : `${pathname}/`;
  const isContact = page === "/contact/";

  useEffect(() => {
    const changedPage = lastPath.current !== pathname;
    lastPath.current = pathname;
    if (changedPage) document.title = pages[page]?.title ?? profile.name;
    // ScrollRestoration handles the position. Move keyboard focus to the same destination.
    if (hash) document.getElementById(hash.slice(1))?.focus({ preventScroll: true });
    else if (changedPage) main.current?.focus({ preventScroll: true });
  }, [page, pathname, hash, key]);

  return (
    <div id="top" tabIndex={-1}>
      <Link to="#main" className="skip-link">Skip to content</Link>
      <Header />
      <main id="main" ref={main} tabIndex={-1}>
        <div key={pathname} className="page">
          <Outlet />
        </div>
      </main>
      <Footer compact={isContact} />
      <ScrollRestoration />
    </div>
  );
}
