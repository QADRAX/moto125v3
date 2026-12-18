"use client";

import * as React from "react";
import {
  BrowseChromeContext,
  ChromeStoreContext,
} from "./BrowseChrome.context.js";
import type { ChromeOutletState } from "./BrowseChrome.store.js";
import type { BrowseChromeContextValue } from "./BrowseChrome.type.js";

/** Site browse chrome registration API, or null outside the provider. */
export function useBrowseChrome(): BrowseChromeContextValue | null {
  return React.useContext(BrowseChromeContext);
}

/** Current dock payload + motion flags for the top/bottom outlets. */
export function useChromeOutletState(): ChromeOutletState {
  const store = React.useContext(ChromeStoreContext);
  if (!store) {
    throw new Error(
      "BrowseChromeTop/Bottom must be used within BrowseChromeProvider",
    );
  }
  return React.useSyncExternalStore(
    store.subscribe,
    store.getSnapshot,
    store.getSnapshot,
  );
}
