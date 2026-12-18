"use client";

import * as React from "react";
import type { ChromeStore } from "./BrowseChrome.store.js";
import type { BrowseChromeContextValue } from "./BrowseChrome.type.js";

/** Registration API for pages that push their dock payload to the site chrome. */
export const BrowseChromeContext =
  React.createContext<BrowseChromeContextValue | null>(null);

/** Store read by the site-level top/bottom dock outlets. */
export const ChromeStoreContext = React.createContext<ChromeStore | null>(null);
