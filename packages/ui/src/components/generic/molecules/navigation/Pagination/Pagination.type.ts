import type { Sx } from "../../../../../utils/sx.js";

/** Props for {@link Pagination}. */
export type PaginationProps = {
  page: number;
  totalPages: number;
  /** Prefer this; receives 1-based page number. */
  hrefForPage?: (page: number) => string;
  /** Articles-style: page 1 = baseHref, else `${baseHref}/p/${n}`. */
  baseHref?: string;
  className?: string;
  sx?: Sx;
};

export function pageHrefFromBase(baseHref: string, page: number): string {
  return page <= 1 ? baseHref : `${baseHref}/p/${page}`;
}
