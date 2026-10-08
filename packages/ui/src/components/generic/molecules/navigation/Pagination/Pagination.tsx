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
  ariaLabel: "Paginación",
  previous: "Anterior",
  next: "Siguiente",
} as const;

const WINDOW_SIZE = 5;

/** Fixed-length sliding window — always `size` slots (null = empty spacer). */
export function fixedPageWindow(
  page: number,
  totalPages: number,
  size = WINDOW_SIZE,
): Array<number | null> {
  if (totalPages <= 0) return Array.from({ length: size }, () => null);
  const window = Math.min(size, totalPages);
  const start = Math.max(
    1,
    Math.min(page - Math.floor(window / 2), totalPages - window + 1),
  );
  return Array.from({ length: size }, (_, i) => {
    const p = start + i;
    return p <= totalPages ? p : null;
  });
}

/**
 * Windowed pagination nav — dense chrome-style actions (no boxed links).
 * Layout is fixed: Prev + N page slots + Next (empty slots keep width).
 */
export function Pagination({
  page,
  totalPages,
  hrefForPage,
  hrefSpec,
  baseHref = "",
  Link,
  labels,
  sx,
  slots,
  slotProps,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const l = { ...DEFAULT_LABELS, ...labels };
  const linkComponent = Link ?? "a";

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

  const pages = fixedPageWindow(page, totalPages, WINDOW_SIZE);
  const canPrev = page > 1;
  const canNext = page < totalPages;

  const pageLinkProps = (opts?: {
    current?: boolean;
    extra?: Partial<AnchorProps>;
  }) =>
    mergeSlotProps(slot.pageLink.props as AnchorProps, {
      // Host Link (Next) is a custom element type; Anchor is polymorphic.
      component: linkComponent as AnchorProps["component"],
      variant: opts?.current ? "catalogPaginationCurrent" : "catalogPagination",
      ...(opts?.extra ?? {}),
    });

  const disabledChromeProps = mergeSlotProps(
    slot.pageLink.props as AnchorProps,
    {
      variant: "catalogPagination",
      sx: { opacity: "muted", pointerEvents: "none" },
    },
  );

  return (
    <slot.root.Component component="nav" {...slot.root.props}>
      {canPrev ? (
        <slot.pageLink.Component
          href={href(page - 1)}
          rel="prev"
          {...pageLinkProps()}
        >
          {l.previous}
        </slot.pageLink.Component>
      ) : (
        <slot.pageLink.Component
          component="span"
          aria-disabled="true"
          {...disabledChromeProps}
        >
          {l.previous}
        </slot.pageLink.Component>
      )}

      {pages.map((p, i) =>
        p == null ? (
          <slot.pageSlot.Component
            key={`empty-${i}`}
            {...slot.pageSlot.props}
            aria-hidden
          />
        ) : (
          <slot.pageLink.Component
            key={p}
            href={href(p)}
            aria-current={p === page ? "page" : undefined}
            {...pageLinkProps({ current: p === page })}
          >
            {p}
          </slot.pageLink.Component>
        ),
      )}

      {canNext ? (
        <slot.pageLink.Component
          href={href(page + 1)}
          rel="next"
          {...pageLinkProps()}
        >
          {l.next}
        </slot.pageLink.Component>
      ) : (
        <slot.pageLink.Component
          component="span"
          aria-disabled="true"
          {...disabledChromeProps}
        >
          {l.next}
        </slot.pageLink.Component>
      )}
    </slot.root.Component>
  );
}
