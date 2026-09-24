import type { CreateSlotsAndSlotProps } from "../../../../../types/slots.js";
import type { Sx } from "../../../../../utils/sx.js";
import type { PaginationSlotMap } from "./Pagination.styles.js";

/** Props for {@link Pagination}. */
export type PaginationOwnProps = {
  page: number;
  totalPages: number;
  /** Prefer this; receives 1-based page number. */
  hrefForPage?: (page: number) => string;
  /** Articles-style: page 1 = baseHref, else `${baseHref}/p/${n}`. */
  baseHref?: string;
  className?: string;
  sx?: Sx;
};

export type PaginationProps = PaginationOwnProps &
  CreateSlotsAndSlotProps<PaginationSlotMap>;

export function pageHrefFromBase(baseHref: string, page: number): string {
  return page <= 1 ? baseHref : `${baseHref}/p/${page}`;
}
