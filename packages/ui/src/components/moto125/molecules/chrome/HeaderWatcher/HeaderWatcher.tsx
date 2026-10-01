"use client";

import * as React from "react";

/** Observes the main header and toggles `body.show-compact-header` when it scrolls away. */
export type HeaderWatcherProps = {
  /** Element id to observe (default `main-header`). */
  targetId?: string;
};

/**
 * Toggles `body.show-compact-header` when `#main-header` leaves the viewport.
 * Uses a small rootMargin + state guard to avoid edge flicker.
 */
export function HeaderWatcher({
  targetId = "main-header",
}: HeaderWatcherProps) {
  React.useEffect(() => {
    const el = document.getElementById(targetId);
    if (!el) return;

    let showingCompact = document.body.classList.contains(
      "show-compact-header",
    );
    let frame = 0;

    const apply = (next: boolean) => {
      if (next === showingCompact) return;
      showingCompact = next;
      document.body.classList.toggle("show-compact-header", next);
    };

    const onChange = ([entry]: IntersectionObserverEntry[]) => {
      // Compact when main header is mostly out of view (not at the noisy 0px edge).
      const next = !entry.isIntersecting;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => apply(next));
    };

    const obs = new IntersectionObserver(onChange, {
      root: null,
      threshold: 0,
      // Slight inset so we don't thrash when the header border sits on the viewport edge.
      rootMargin: "-8px 0px 0px 0px",
    });

    obs.observe(el);
    return () => {
      cancelAnimationFrame(frame);
      obs.disconnect();
      document.body.classList.remove("show-compact-header");
    };
  }, [targetId]);

  return null;
}
