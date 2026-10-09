"use client";

import { mergeSlotProps } from "../../../../../types/slots.js";
import { useSlots } from "../../../../../types/useSlots.js";
import type { AnchorProps } from "../../../atoms/actions/Anchor/Anchor.type.js";
import { ChevronLeftIcon } from "../../../atoms/icons/ChevronLeftIcon.js";
import { ChevronRightIcon } from "../../../atoms/icons/ChevronRightIcon.js";
import { PAGINATION_DEFAULT_LABELS } from "./Pagination.constants.js";
import {
  pageHrefFromBase,
  hrefFromPaginationSpec,
  type PaginationProps,
} from "./Pagination.type.js";
import { paginationStyles } from "./Pagination.styles.js";
import { pageRangeItems } from "./Pagination.utils.js";

/**
 * Compact pagination nav — prev/next icons and ellipsis page range.
 * Page-size control lives in {@link PaginationPageSize} (dock summary).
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
  const l = { ...PAGINATION_DEFAULT_LABELS, ...labels };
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

  if (totalPages <= 1) return null;

  const href = (p: number) => {
    if (hrefForPage) return hrefForPage(p);
    if (hrefSpec) return hrefFromPaginationSpec(hrefSpec, p);
    return pageHrefFromBase(baseHref, p);
  };

  const pages = pageRangeItems(page, totalPages);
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
          aria-label={l.previous}
          {...pageLinkProps()}
        >
          <ChevronLeftIcon size={16} />
        </slot.pageLink.Component>
      ) : (
        <slot.pageLink.Component
          component="span"
          aria-disabled="true"
          aria-label={l.previous}
          {...disabledChromeProps}
        >
          <ChevronLeftIcon size={16} />
        </slot.pageLink.Component>
      )}

      {pages.map((item, i) =>
        item === "ellipsis" ? (
          <slot.ellipsis.Component
            key={`ellipsis-${i}`}
            {...slot.ellipsis.props}
            aria-hidden
          >
            …
          </slot.ellipsis.Component>
        ) : (
          <slot.pageLink.Component
            key={item}
            href={href(item)}
            aria-current={item === page ? "page" : undefined}
            {...pageLinkProps({ current: item === page })}
          >
            {item}
          </slot.pageLink.Component>
        ),
      )}

      {canNext ? (
        <slot.pageLink.Component
          href={href(page + 1)}
          rel="next"
          aria-label={l.next}
          {...pageLinkProps()}
        >
          <ChevronRightIcon size={16} />
        </slot.pageLink.Component>
      ) : (
        <slot.pageLink.Component
          component="span"
          aria-disabled="true"
          aria-label={l.next}
          {...disabledChromeProps}
        >
          <ChevronRightIcon size={16} />
        </slot.pageLink.Component>
      )}
    </slot.root.Component>
  );
}
