"use client";

import type { ReactNode } from "react";
import { PageFade } from "@moto125/ui";

/**
 * Remounts on every navigation — enter fade for page body content.
 * Browse chrome enter/exit is handled by BrowseChromeProvider in SiteLayout.
 */
export default function Template({ children }: { children: ReactNode }) {
  return <PageFade>{children}</PageFade>;
}
