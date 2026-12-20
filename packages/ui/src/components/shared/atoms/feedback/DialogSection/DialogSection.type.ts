import type * as React from "react";
import type { DialogSectionVariantProps } from "./DialogSection.variants.js";

/** Props for one vertical band of a {@link Dialog}. */
export type DialogSectionOwnProps = {
  variant?: DialogSectionVariantProps["variant"];
  children?: React.ReactNode;
};

export type DialogSectionProps = DialogSectionOwnProps &
  Pick<React.HTMLAttributes<HTMLDivElement>, "id" | "aria-busy"> &
  React.RefAttributes<HTMLDivElement>;
