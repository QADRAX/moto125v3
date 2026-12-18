"use client";

import * as React from "react";
import { createChromeStore, type ChromeStore } from "./BrowseChrome.store.js";
import {
  BrowseChromeContext,
  ChromeStoreContext,
} from "./BrowseChrome.context.js";
import type { BrowseChromeContextValue } from "./BrowseChrome.type.js";

/**
 * Holds site-level browse chrome state. Place {@link BrowseChromeTop} /
 * {@link BrowseChromeBottom} as the first/last children of `<Main>` (direct
 * children — no short wrappers) so sticky top + footer-meet keep working.
 */
export function BrowseChromeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const storeRef = React.useRef<ChromeStore | null>(null);
  if (storeRef.current == null) {
    storeRef.current = createChromeStore();
  }
  const store = storeRef.current;

  const value = React.useMemo<BrowseChromeContextValue>(
    () => ({
      register: store.register,
      retain: store.retain,
      release: store.release,
      unregister: store.release,
      active: true,
    }),
    [store],
  );

  React.useEffect(() => () => store.dispose(), [store]);

  return (
    <ChromeStoreContext.Provider value={store}>
      <BrowseChromeContext.Provider value={value}>
        {children}
      </BrowseChromeContext.Provider>
    </ChromeStoreContext.Provider>
  );
}
