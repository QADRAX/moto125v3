/** Props for a small speedometer. */
export type SpeedGaugeOwnProps = {
  value: number;
  /** End of the dial. */
  max: number;
  unit: string;
  highlight?: boolean;
  /** Read instead of the drawing. */
  "aria-label": string;
};

export type SpeedGaugeProps = SpeedGaugeOwnProps;
