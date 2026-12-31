import type { ReactNode } from "react";
import localFont from "next/font/local";
import "@/styles/index.css";

const geist = localFont({
  src: "./fonts/geist.woff2",
  variable: "--geist",
  weight: "100 900",
});
const ink = localFont({
  src: "./fonts/instrument-serif-italic.woff2",
  variable: "--ink-serif",
  style: "italic",
  weight: "400",
  adjustFontFallback: "Times New Roman",
});

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${geist.variable} ${ink.variable}`}>
      <body>{children}</body>
    </html>
  );
}
