import {
  ARTICLE_OUTLINE_HEADING_SELECTOR,
  ARTICLE_OUTLINE_SCROLL_OFFSET_PX,
  ARTICLE_OUTLINE_SECTION_SELECTOR,
  ARTICLE_SECTION_IDS,
} from "./ArticleOutlineMenu.constants.js";
import type { ArticleOutlineItem } from "./ArticleOutlineMenu.type.js";

const OUTLINE_TARGET_SELECTOR = `${ARTICLE_OUTLINE_HEADING_SELECTOR}, ${ARTICLE_OUTLINE_SECTION_SELECTOR}`;

function headingLevel(el: HTMLElement): number {
  // Article bodies render `#` one tag down and keep the depth here.
  const declared = Number(el.dataset.outlineLevel);
  if (declared >= 1) return declared;
  const tag = el.tagName.toLowerCase();
  if (tag === "h1") return 1;
  if (tag === "h2") return 2;
  if (tag === "h3") return 3;
  if (tag === "h4") return 4;
  // Structural sections sit as chapter-level entries under the root.
  return 1;
}

function outlineLabel(el: HTMLElement): string {
  const sectionLabel = el.getAttribute("data-article-section")?.trim();
  if (sectionLabel) return sectionLabel;
  return el.textContent?.replace(/\s+/g, " ").trim() || el.id;
}

/**
 * Collect body outline entries (document order): markdown `#`–`####` and
 * structural `[data-article-section]` blocks. Skips headings nested inside
 * those structural sections (e.g. SectionHeader pills).
 */
export function collectArticleOutlineItems(
  root: ParentNode,
): ArticleOutlineItem[] {
  const nodes = root.querySelectorAll(OUTLINE_TARGET_SELECTOR);
  const items: ArticleOutlineItem[] = [];
  const seen = new Set<string>();

  for (const node of nodes) {
    if (!(node instanceof HTMLElement)) continue;
    const id = node.id.trim();
    if (!id || seen.has(id)) continue;
    // Root lives on the hero; never re-collect it from the body.
    if (id === ARTICLE_SECTION_IDS.start) continue;

    const isSection = node.hasAttribute("data-article-section");
    if (!isSection && node.closest(ARTICLE_OUTLINE_SECTION_SELECTOR)) {
      continue;
    }

    const label = outlineLabel(node);
    if (!label) continue;

    seen.add(id);
    items.push({
      id,
      label,
      level: headingLevel(node),
      kind: "section",
    });
  }

  return items;
}

/** Prepend article title root when the body exposes at least one section. */
export function withArticleOutlineRoot(
  bodyItems: ArticleOutlineItem[],
  root: { id: string; label: string } | null | undefined,
): ArticleOutlineItem[] {
  if (!root?.id || !root.label.trim() || bodyItems.length === 0) {
    return bodyItems;
  }
  return [
    { id: root.id, label: root.label.trim(), level: 0, kind: "root" },
    ...bodyItems,
  ];
}

export function activeArticleOutlineLabel(
  items: ArticleOutlineItem[],
  activeId: string | null | undefined,
  fallback: string,
): string {
  if (!items.length) return fallback;
  const active =
    (activeId ? items.find((item) => item.id === activeId) : null) ?? items[0];
  return active?.label ?? fallback;
}

/**
 * Depth marker for outline rows (same typeface as the label).
 * level 0–1: none; deeper levels add middots so h2–h4 read as nested.
 */
export function outlineLevelPrefix(level: number | undefined): string {
  if (level == null || level <= 1) return "";
  return `${"·".repeat(level - 1)} `;
}

export function outlineRowIndent(
  level: number | undefined,
): "none" | "sm" | "md" | "lg" | "xl" {
  if (level == null || level <= 0) return "none";
  if (level === 1) return "sm";
  if (level === 2) return "md";
  if (level === 3) return "lg";
  return "xl";
}

/** Smooth scroll so the target clears site header + article sticky dock. */
export function scrollToArticleOutlineId(id: string): void {
  const el = document.getElementById(id);
  if (!el) return;

  const top =
    el.getBoundingClientRect().top +
    window.scrollY -
    ARTICLE_OUTLINE_SCROLL_OFFSET_PX;

  window.scrollTo({
    top: Math.max(0, top),
    behavior: "smooth",
  });
}
