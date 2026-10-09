"use client";

import * as React from "react";
import { StickyDock } from "../../../../generic/molecules/layout/StickyDock/StickyDock.js";
import { PaginationDock } from "../../../../generic/molecules/navigation/PaginationDock/PaginationDock.js";
import {
  createChromeStore,
  type ChromeOutletState,
  type ChromeStore,
} from "./BrowseChrome.store.js";
import type { BrowseChromeContextValue } from "./BrowseChrome.type.js";

const BrowseChromeContext = React.createContext<BrowseChromeContextValue | null>(
  null,
);

const ChromeStoreContext = React.createContext<ChromeStore | null>(null);

export function useBrowseChrome(): BrowseChromeContextValue | null {
  return React.useContext(BrowseChromeContext);
}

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

function useChromeOutletState(): ChromeOutletState {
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

/**
 * Sticky top dock — first child of `<Main>`.
 * Shell motion via `visible`; action crossfade via `contentVisible` (inner).
 */
export function BrowseChromeTop() {
  const { display, shellOpen, contentOpen, shellMounted } =
    useChromeOutletState();

  if (!shellMounted || display == null) return null;

  return (
    <StickyDock
      stickyTop={display.stickyTop}
      placement={display.placement}
      visible={shellOpen}
      contentVisible={contentOpen}
      leading={display.leading}
      actions={display.actions}
      toolbar={display.toolbar}
      search={display.search}
    />
  );
}

/**
 * Sticky bottom dock — last child of `<Main>` (before site footer).
 * ActionDock (`bottom`) wins over PaginationDock when both are registered.
 */
export function BrowseChromeBottom() {
  const { display, shellOpen, contentOpen, shellMounted } =
    useChromeOutletState();

  const hasActionDock = display?.bottom != null;
  const hasPagination =
    display != null &&
    !hasActionDock &&
    (display.summary != null || display.pagination != null);

  if (!shellMounted || display == null) return null;

  if (hasActionDock && display.bottom != null) {
    return React.cloneElement(display.bottom, {
      visible: shellOpen,
      contentVisible: contentOpen,
    });
  }

  if (!hasPagination) return null;

  return (
    <PaginationDock
      summary={display.summary}
      visible={shellOpen}
      contentVisible={contentOpen}
    >
      {display.pagination}
    </PaginationDock>
  );
}
