export const DEFAULT_PAGE_SIZE = 12;

export const DEFAULT_PAGE_SIZE_OPTIONS = [12, 24, 48] as const;

export const PAGE_SIZE_QUERY_KEY = "ps";

/** Neutral English defaults — hosts pass i18n via `labels`. */
export const PAGINATION_DEFAULT_LABELS = {
  ariaLabel: "Pagination",
  previous: "Previous",
  next: "Next",
} as const;
