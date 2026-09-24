/** Props for a decorative gradient scrim over card media. */
export type CardOverlayProps = {
  /** Additional CSS class names on the overlay layer. */
  className?: string;
  /** CSS `background` value (e.g. linear-gradient). */
  gradient?: string;
  /** When true, overlay fades in on card hover. */
  hover?: boolean;
};
