export type BrowsePaginationSummaryOwnProps = {
  page: number;
  totalPages: number;
  count: number;
  /** Result-count template with `{count}` when a single page. */
  resultCountLabel: string;
  /** Paged template with `{page}`, `{totalPages}`, `{count}`. */
  pagedSummaryLabel: string;
  pageSize?: number;
  pageSizeOptions?: readonly number[];
  onPageSizeChange?: (pageSize: number) => void;
  pageSizeLabel?: string;
  pageSizeValueLabel?: string;
};

export type BrowsePaginationSummaryProps = BrowsePaginationSummaryOwnProps;
