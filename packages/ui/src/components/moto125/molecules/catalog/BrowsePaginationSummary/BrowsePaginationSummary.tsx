"use client";

import { Show } from "../../../../shared/atoms/layout/Show/Show.js";
import { Text } from "../../../../shared/atoms/typography/Text/Text.js";
import { PaginationPageSize } from "../../../../shared/molecules/navigation/PaginationPageSize/PaginationPageSize.js";
import { formatMessage } from "../../../../../messages/merge.js";
import type { BrowsePaginationSummaryProps } from "./BrowsePaginationSummary.type.js";

/**
 * Dock summary line: “Pág. 1/6 · 72 resultados · 12 por página” — text only.
 * Phones keep just the page size when the pager needs the room.
 */
export function BrowsePaginationSummary({
  page,
  totalPages,
  count,
  resultCountLabel,
  pagedSummaryLabel,
  pageSize,
  pageSizeOptions,
  onPageSizeChange,
  pageSizeLabel,
  pageSizeValueLabel,
}: BrowsePaginationSummaryProps) {
  const main =
    totalPages > 1
      ? formatMessage(pagedSummaryLabel, { page, totalPages, count })
      : formatMessage(resultCountLabel, { count });

  const showPageSize =
    pageSize != null && onPageSizeChange != null;

  const text = (
    <Text component="span" variant="dockMeta" mb="none" opacity="muted">
      {main}
      {showPageSize ? " ·" : null}
    </Text>
  );

  return (
    <>
      {totalPages > 1 ? <Show from="sm">{text}</Show> : text}
      {showPageSize ? (
        <PaginationPageSize
          value={pageSize}
          options={pageSizeOptions}
          onChange={onPageSizeChange}
          labels={{
            pageSize: pageSizeLabel,
            pageSizeValue: pageSizeValueLabel,
          }}
        />
      ) : null}
    </>
  );
}
