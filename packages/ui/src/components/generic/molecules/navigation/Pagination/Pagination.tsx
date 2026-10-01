"use client";

import { mergeSlotProps } from "../../../../../types/slots.js";
import { useSlots } from "../../../../../types/useSlots.js";
import type { AnchorProps } from "../../../atoms/actions/Anchor/Anchor.type.js";
import {
  pageHrefFromBase,
  hrefFromPaginationSpec,
  type PaginationProps,
} from "./Pagination.type.js";
import { paginationStyles } from "./Pagination.styles.js";

const DEFAULT_LABELS = {
  ariaLabel: "Pagination",
  previous: "Previous",
  next: "Next",
} as const;

/**
 * Windowed pagination nav — dense chrome-style actions (no boxed links).
 */
export function Pagination({
  page,
  totalPages,
  hrefForPage,
  hrefSpec,
  baseHref = "",
  labels,
  sx,
  slots,
  slotProps,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const l = { ...DEFAULT_LABELS, ...labels };

  const slot = useSlots(paginationStyles, {
    slots,
    slotProps,
    sx,
    extras: {
      root: {
        "aria-label": l.ariaLabel,
        "data-catalog-pagination": "",
      },
    },
  });

  const href = (p: number) => {
    if (hrefForPage) return hrefForPage(p);
    if (hrefSpec) return hrefFromPaginationSpec(hrefSpec, p);
    return pageHrefFromBase(baseHref, p);
  };

  const windowSize = 5;
  const start = Math.max(1, page - Math.floor(windowSize / 2));
  const end = Math.min(totalPages, start + windowSize - 1);
  const pages = Array.from({ length: end - start + 1 }, (_, i) => start + i);

  const pageLinkProps = (opts?: { current?: boolean; extra?: Partial<AnchorProps> }) =>
    mergeSlotProps(slot.pageLink.props as AnchorProps, {
      variant: opts?.current ? "catalogPaginationCurrent" : "catalogPagination",
      ...(opts?.extra ?? {}),
    });

  return (
    <slot.root.Component component="nav" {...slot.root.props}>
      {page > 1 ? (
        <slot.pageLink.Component
          href={href(page - 1)}
          rel="prev"
          {...pageLinkProps()}
        >
          {l.previous}
        </slot.pageLink.Component>
      ) : null}

      {start > 1 ? (
        <>
          <slot.pageLink.Component href={href(1)} {...pageLinkProps()}>
            1
          </slot.pageLink.Component>
          {start > 2 ? (
            <slot.ellipsis.Component {...slot.ellipsis.props}>
              …
            </slot.ellipsis.Component>
          ) : null}
        </>
      ) : null}

      {pages.map((p) => (
        <slot.pageLink.Component
          key={p}
          href={href(p)}
          aria-current={p === page ? "page" : undefined}
          {...pageLinkProps({ current: p === page })}
        >
          {p}
        </slot.pageLink.Component>
      ))}

      {end < totalPages ? (
        <>
          {end < totalPages - 1 ? (
            <slot.ellipsis.Component {...slot.ellipsis.props}>
              …
            </slot.ellipsis.Component>
          ) : null}
          <slot.pageLink.Component
            href={href(totalPages)}
            {...pageLinkProps()}
          >
            {totalPages}
          </slot.pageLink.Component>
        </>
      ) : null}

      {page < totalPages ? (
        <slot.pageLink.Component
          href={href(page + 1)}
          rel="next"
          {...pageLinkProps()}
        >
          {l.next}
        </slot.pageLink.Component>
      ) : null}
    </slot.root.Component>
  );
}
