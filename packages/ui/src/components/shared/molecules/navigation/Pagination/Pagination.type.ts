import type { SlotableComponentProps } from "../../../../../types/slots.js";
import type { UiLinkComponent } from "../../../../../types/link.js";
import type { Sx } from "../../../../../utils/sx.js";
import { catalogHref } from "../../../../../utils/catalog/searchParams.js";
import type { PaginationSlotMap } from "./Pagination.styles.js";

/**
 * Serializable pagination link builder (safe to pass from Server → Client Components).
 * - With `pagePathPrefix`: page 1 → `pathname`, page N → `${pagePathPrefix}/${N}` (+ query).
 * - Without: same `pathname`, page N adds `pageQueryKey` (default `p`) to the query.
 */
export type PaginationHrefSpec = {
  pathname: string;
  pagePathPrefix?: string;
  query?: Record<string, string>;
  pageQueryKey?: string;
};

/** Build href for a 1-based page from a serializable {@link PaginationHrefSpec}. */
export function hrefFromPaginationSpec(
  spec: PaginationHrefSpec,
  page: number,
): string {
  if (spec.pagePathPrefix) {
    const path = page <= 1 ? spec.pathname : `${spec.pagePathPrefix}/${page}`;
    return catalogHref(path, spec.query ?? {});
  }
  const pageKey = spec.pageQueryKey ?? "p";
  return catalogHref(spec.pathname, {
    ...spec.query,
    [pageKey]: page > 1 ? String(page) : undefined,
  });
}

/** Chrome copy for pagination (pass from moto125 / host; no Context in generic). */
export type PaginationLabels = {
  ariaLabel?: string;
  previous?: string;
  next?: string;
};

/** Props for {@link Pagination}. */
export type PaginationOwnProps = {
  page: number;
  totalPages: number;
  /**
   * Client-only callback (Storybook / interactive). Prefer {@link hrefSpec}
   * when props cross the Server → Client boundary.
   */
  hrefForPage?: (page: number) => string;
  /** Serializable href builder for RSC → client. */
  hrefSpec?: PaginationHrefSpec;
  /** Articles-style fallback: page 1 = baseHref, else `${baseHref}/p/${n}`. */
  baseHref?: string;
  /**
   * Host router link (e.g. Next `<Link>`). When omitted, page links are native
   * `<a>` and may trigger a full document load.
   */
  Link?: UiLinkComponent;
  /** i18n strings — defaults are neutral English. */
  labels?: PaginationLabels;
  sx?: Sx;
};

export type PaginationProps = PaginationOwnProps &
  SlotableComponentProps<PaginationSlotMap>;

export function pageHrefFromBase(baseHref: string, page: number): string {
  return page <= 1 ? baseHref : `${baseHref}/p/${page}`;
}
