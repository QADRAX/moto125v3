"use client";

import { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import { PaginationPageSize } from "../../../../generic/molecules/navigation/PaginationPageSize/PaginationPageSize.js";
import { formatMessage } from "../../../../../messages/merge.js";
import type { BrowsePaginationSummaryProps } from "./BrowsePaginationSummary.type.js";

/**
 * Dock summary line: “Pág. 1/6 · 72 resultados · 12 por página” — text only.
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

  return (
    <>
      <Text component="span" variant="dockMeta" mb="none" opacity="muted">
        {main}
        {showPageSize ? " ·" : null}
      </Text>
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
