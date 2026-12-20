import type * as React from "react";

/** Props for a single-value range control. */
export type SliderOwnProps = {
  value: number;
  onValueChange: (value: number) => void;
  min: number;
  max: number;
  step?: number;
  /** Spoken value, with its unit. */
  valueText?: string;
};

export type SliderProps = SliderOwnProps &
  Pick<
    React.InputHTMLAttributes<HTMLInputElement>,
    "id" | "name" | "disabled" | "aria-label" | "aria-labelledby"
  >;
