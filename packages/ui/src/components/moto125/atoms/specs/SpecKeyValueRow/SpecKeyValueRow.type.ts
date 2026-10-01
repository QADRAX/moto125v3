export type SpecKeyValueRowProps = {
  label: string;
  value?: string | null;
  index: number;
  /** Fallback when value is empty. Passed by parent (no Context in atoms). */
  noData?: string;
};
