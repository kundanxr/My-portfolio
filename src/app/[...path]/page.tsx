import { pages } from "@/content/pages";
import App from "../App";
import { pageMetadata } from "../metadata";

type PageProps = { params: Promise<{ path: string[] }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(pages)
    .filter((path) => path !== "/")
    .map((path) => ({ path: path.split("/").filter(Boolean) }));
}

export async function generateMetadata({ params }: PageProps) {
  return pageMetadata(`/${(await params).path.join("/")}/`);
}

export default async function PortfolioPage({ params }: PageProps) {
  return <App initialPath={`/${(await params).path.join("/")}/`} />;
}
