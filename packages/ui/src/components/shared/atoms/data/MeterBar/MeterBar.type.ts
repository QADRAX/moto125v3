/** Props for a bar that starts at zero. The figure itself goes in text. */
export type MeterBarOwnProps = {
  /** Filled part, 0–100. */
  value: number;
  /** Best of its group. */
  highlight?: boolean;
};

export type MeterBarProps = MeterBarOwnProps;
