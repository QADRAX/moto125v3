import { PAGE_FRAME_DOCKED_SCROLL_MARGIN_PX } from "../../../../shared/molecules/layout/PageFrame/PageFrame.constants.js";

export { ARTICLE_SECTION_IDS } from "../../../../../moto125/articleSections.constants.js";

export const ARTICLE_OUTLINE_MENU_ICON_SIZE = 18;

export const ARTICLE_OUTLINE_MIN_ITEMS = 2;

/** Matches StickyDock / PageFrame chrome so scroll-spy aligns with scroll-margin. */
export const ARTICLE_OUTLINE_SCROLL_MARGIN_PX = 56;

/**
 * Header offset + sticky dock when past-sentinel chrome is visible.
 * Keeps jumped headings readable under the dual chrome stack.
 */
export const ARTICLE_OUTLINE_SCROLL_OFFSET_PX = PAGE_FRAME_DOCKED_SCROLL_MARGIN_PX;

/** Markdown ATX headings (`#` … `####`) rendered with rehype-slug ids. */
export const ARTICLE_OUTLINE_HEADING_SELECTOR =
  "h1[id], h2[id], h3[id], h4[id], h5[id]";

export const ARTICLE_OUTLINE_SECTION_SELECTOR = "[data-article-section][id]";
