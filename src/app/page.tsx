import App from "./App";
import { pageMetadata } from "./metadata";

export const metadata = pageMetadata("/");

export default function HomePage() {
  return <App initialPath="/" />;
}
