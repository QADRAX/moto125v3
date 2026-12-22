import type { MouseEvent } from "react";

/** Returns item offsets and the index currently in view (by left edge). */
export function getOffsets(root: HTMLUListElement | null) {
  if (!root) return { offsets: [] as number[], idx: 0 };
  const lis = Array.from(
    root.querySelectorAll<HTMLLIElement>("li[data-index]"),
  );
  // `offsetLeft` counts from the page: measure from the start of the list.
  const start = lis[0]?.offsetLeft ?? 0;
  const offsets = lis.map((li) => li.offsetLeft - start);
  const sl = root.scrollLeft;
  let idx = 0;
  for (let i = 0; i < offsets.length; i++) {
    if (offsets[i] <= sl + 1) idx = i;
    else break;
  }
  return { offsets, idx };
}

/** Smoothly scrolls the list to a given item index. */
export function scrollToIndex(root: HTMLUListElement | null, nextIdx: number) {
  if (!root) return;
  const left = getOffsets(root).offsets[nextIdx];
  if (left == null) return;
  root.scrollTo({ left, behavior: "smooth" });
}

/**
 * Card-level click handler:
 * - If click target is interactive, do nothing.
 * - Otherwise forward click to first inner <a>.
 */
export function handleCardClick(e: MouseEvent<HTMLLIElement>) {
  const target = e.target as HTMLElement;
  const interactive = target.closest(
    "a, button, input, textarea, select, label, [role='button']",
  );
  if (interactive) return;

  const anchor = (e.currentTarget as HTMLElement).querySelector("a");
  anchor?.click();
}
