import type * as React from "react";

export type FadeOwnProps = {
  /** When false the content is transparent; flipping it animates opacity. */
  visible: boolean;
  /** Transition duration in milliseconds. */
  durationMs: number;
  /** CSS easing function for the opacity transition. */
  easing?: string;
  children?: React.ReactNode;
};

export type FadeProps = FadeOwnProps;
