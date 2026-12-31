"use client";

import { useState } from "react";
import { RouterProvider } from "react-router";
import { MotionConfig } from "motion/react";
import { portfolioRouter } from "./routes";

export default function App({ initialPath }: { initialPath: string }) {
  const [router] = useState(() => portfolioRouter(initialPath));
  return (
    <MotionConfig reducedMotion="user">
      <RouterProvider router={router} />
    </MotionConfig>
  );
}
