/** Chrome bar height — matches header bar (`height="lg"` / h-14). */
export const PAGE_FRAME_CHROME_HEIGHT_PX = 56;

/** Bottom pagination dock height (bar + bottom breathing room). */
export const PAGINATION_DOCK_HEIGHT_PX = 56;

/** Spacer when pagination dock is fixed. */
export const PAGINATION_DOCK_OFFSET = "3.5rem" as const;

/** @deprecated Prefer {@link PAGE_FRAME_CHROME_HEIGHT_PX}. */
export const CATALOG_BROWSE_DOCK_HEIGHT_PX = PAGE_FRAME_CHROME_HEIGHT_PX;

/** @deprecated Prefer {@link PAGINATION_DOCK_HEIGHT_PX}. */
export const CATALOG_BROWSE_PAGINATION_HEIGHT_PX = PAGINATION_DOCK_HEIGHT_PX;

/** @deprecated Prefer {@link PAGINATION_DOCK_OFFSET}. */
export const CATALOG_BROWSE_PAGINATION_OFFSET = PAGINATION_DOCK_OFFSET;

/** @deprecated Bottom dock footprint; bottom chrome removed. */
export const CATALOG_BROWSE_DOCK_OFFSET = "calc(3.5rem + 3px)" as const;

/** @deprecated Use scroll-margin with {@link PAGE_FRAME_CHROME_HEIGHT_PX}. */
export const CATALOG_BROWSE_SCROLL_MARGIN_PX = PAGE_FRAME_CHROME_HEIGHT_PX;

/** Default sticky top under a typical site header (override from product). */
export const PAGE_FRAME_DEFAULT_STICKY_TOP = "3.5rem" as const;

/** @deprecated Prefer product stickyTop; was `--moto125-header-offset`. */
export const CATALOG_BROWSE_HEADER_OFFSET = PAGE_FRAME_DEFAULT_STICKY_TOP;
