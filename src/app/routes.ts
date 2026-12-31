import { createBrowserRouter, createMemoryRouter, type RouteObject } from "react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { Home, About } from "@/views/Profile";
import { Work } from "@/views/Work";
import { CaseStudy } from "@/views/CaseStudy";
import { Playground } from "@/views/Playground";
import { Contact } from "@/components/Contact";

const routes: RouteObject[] = [
  {
    path: "/",
    Component: SiteLayout,
    children: [
      { index: true, Component: Home },
      { path: "work", Component: Work },
      { path: "work/:slug", Component: CaseStudy },
      { path: "about", Component: About },
      { path: "playground", Component: Playground },
      { path: "contact", Component: Contact },
    ],
  },
];

// Pre-render each deep link in isolation. Share one browser history after hydration.
let browser: ReturnType<typeof createBrowserRouter> | undefined;
export function portfolioRouter(initialPath: string) {
  if (typeof window === "undefined") {
    return createMemoryRouter(routes, { initialEntries: [initialPath] });
  }
  return (browser ??= createBrowserRouter(routes));
}
