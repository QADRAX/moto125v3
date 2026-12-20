import type * as React from "react";

/** Props for the name of a picture, shown on hover, focus or tap. */
export type TooltipOwnProps = {
  /** Visible copy, and the accessible name of the trigger. */
  label: string;
  /** Picture to explain; hidden from assistive technology. */
  children: React.ReactNode;
};

export type TooltipProps = TooltipOwnProps;
