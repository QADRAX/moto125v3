"use client";

import { cn } from "../../../../../utils/cn.js";
import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";
import { mergeSlotProps } from "../../../../../types/slots.js";
import { useSlots } from "../../../../../types/useSlots.js";
import type { AnchorProps } from "../../../atoms/actions/Anchor/Anchor.type.js";
import {
  pageHrefFromBase,
  hrefFromPaginationSpec,
  type PaginationProps,
} from "./Pagination.type.js";
import {
  paginationActionClassName,
  paginationActionCurrentClassName,
  paginationStyles,
} from "./Pagination.styles.js";

/**
 * Windowed pagination nav — dense chrome-style actions (no boxed links).
 */
export function Pagination({
  page,
  totalPages,
  hrefForPage,
  hrefSpec,
  baseHref = "",
  className,
  sx,
  slots,
  slotProps,
}: PaginationProps) {
  const m = useUiMessages();
  if (totalPages <= 1) return null;

  const slot = useSlots(paginationStyles, {
    slots,
    slotProps,
    className,
    sx,
    extras: {
      root: {
        "aria-label": m.pagination.ariaLabel,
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

  const pageLinkProps = (opts?: {
    current?: boolean;
    extra?: Partial<AnchorProps>;
  }) =>
    mergeSlotProps(slot.pageLink.props as AnchorProps, {
      ...(opts?.extra ?? {}),
      className: cn(
        paginationActionClassName,
        opts?.current && paginationActionCurrentClassName,
        (opts?.extra as { className?: string } | undefined)?.className,
      ),
    });

  return (
    <slot.root.Component component="nav" {...slot.root.props}>
      {page > 1 ? (
        <slot.pageLink.Component
          href={href(page - 1)}
          rel="prev"
          {...pageLinkProps()}
        >
          {m.pagination.previous}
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
          {m.pagination.next}
        </slot.pageLink.Component>
      ) : null}
    </slot.root.Component>
  );
}
