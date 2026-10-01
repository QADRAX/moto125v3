import * as React from "react";

export type UsePinnedDockOptions = {
  /** When false, skips observers and leaves pinned=false. */
  enabled?: boolean;
  /**
   * CSS selectors for elements that unpin the dock when intersecting
   * (in addition to the end sentinel).
   */
  unpinSelectors?: string[];
};

export type UsePinnedDockResult = {
  pinned: boolean;
  endRef: React.RefObject<HTMLDivElement | null>;
};

const DEFAULT_UNPIN_SELECTORS = [
  "[data-site-layout-footer]",
  "[data-catalog-browse-footer]",
  "footer",
];

/**
 * Keeps a bottom dock `position: fixed` until the end sentinel (or optional
 * footer targets) enter the viewport.
 */
export function usePinnedDock(
  options: UsePinnedDockOptions = {},
): UsePinnedDockResult {
  const { enabled = true, unpinSelectors = DEFAULT_UNPIN_SELECTORS } = options;
  const endRef = React.useRef<HTMLDivElement | null>(null);
  const [pinned, setPinned] = React.useState(true);

  React.useEffect(() => {
    if (!enabled) {
      setPinned(false);
      return;
    }
    const end = endRef.current;
    if (!end) return;
    if (typeof IntersectionObserver === "undefined") {
      setPinned(false);
      return;
    }

    const extraTargets = unpinSelectors
      .map((sel) =>
        typeof document !== "undefined"
          ? (document.querySelector(sel) as HTMLElement | null)
          : null,
      )
      .filter((el): el is HTMLElement => el != null);

    let endVisible = false;
    const extraVisible = new Map<HTMLElement, boolean>();
    for (const el of extraTargets) extraVisible.set(el, false);

    const sync = () => {
      const anyExtra = [...extraVisible.values()].some(Boolean);
      setPinned(!(endVisible || anyExtra));
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.target === end) endVisible = entry.isIntersecting;
          else if (extraVisible.has(entry.target as HTMLElement)) {
            extraVisible.set(
              entry.target as HTMLElement,
              entry.isIntersecting,
            );
          }
        }
        sync();
      },
      { root: null, threshold: 0 },
    );

    io.observe(end);
    for (const el of extraTargets) io.observe(el);
    return () => io.disconnect();
  }, [enabled, unpinSelectors]);

  return { pinned, endRef };
}
