"use client";

import * as React from "react";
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
import { Show } from "../../../atoms/layout/Show/Show.js";
import { paginationStyles } from "./Pagination.styles.js";
import { isCompactPage, pageRangeItems } from "./Pagination.utils.js";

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
  // Phones only show the current page and the far end of the range.
  const compactEnd = page === totalPages ? 1 : totalPages;
  const compactGap = totalPages > 3 && Math.abs(compactEnd - page) > 1;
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

  const ellipsis = (
    <slot.ellipsis.Component {...slot.ellipsis.props} aria-hidden>
      …
    </slot.ellipsis.Component>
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

      {pages.map((item, i) => {
        if (item === "ellipsis") {
          return (
            <Show key={`ellipsis-${i}`} from="sm">
              {ellipsis}
            </Show>
          );
        }
        const link = (
          <slot.pageLink.Component
            key={item}
            href={href(item)}
            aria-current={item === page ? "page" : undefined}
            {...pageLinkProps({ current: item === page })}
          >
            {item}
          </slot.pageLink.Component>
        );
        if (!isCompactPage(item, page, totalPages)) {
          return (
            <Show key={item} from="sm">
              {link}
            </Show>
          );
        }
        return (
          <React.Fragment key={item}>
            {compactGap && item === totalPages ? (
              <Show until="sm">{ellipsis}</Show>
            ) : null}
            {link}
          </React.Fragment>
        );
      })}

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
