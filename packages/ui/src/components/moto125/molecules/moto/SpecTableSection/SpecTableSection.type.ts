export type SpecTableRow = { label: string; value?: string };

export type SpecTableSectionOwnProps = {
  /** Subsection heading (h3). */
  title: string;
  rows: SpecTableRow[];
  /** Fallback for empty values. */
  noData: string;
};

export type SpecTableSectionProps = SpecTableSectionOwnProps;
