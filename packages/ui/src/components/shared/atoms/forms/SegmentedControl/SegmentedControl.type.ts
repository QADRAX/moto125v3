/** Props for a switch between a few exclusive options. */
export type SegmentedControlOwnProps = {
  options: readonly string[];
  /** Chosen option; none while undefined. */
  value?: string;
  onValueChange: (value: string) => void;
  "aria-label": string;
};

export type SegmentedControlProps = SegmentedControlOwnProps;
