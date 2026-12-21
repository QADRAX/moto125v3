import type * as React from "react";

/** Props for a switch between a few exclusive options. */
export type SegmentedControlOwnProps = {
  options: readonly string[];
  /** Drawing before an option's words, by option. */
  icons?: Readonly<Partial<Record<string, React.ReactNode>>>;
  /** Chosen option; none while undefined. */
  value?: string;
  onValueChange: (value: string) => void;
  "aria-label": string;
};

export type SegmentedControlProps = SegmentedControlOwnProps;
