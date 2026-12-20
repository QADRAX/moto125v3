import type * as React from "react";
import type { ChoiceTileVariantProps } from "./ChoiceTile.variants.js";

/** Props for a choice shown as a drawing, a logo or an empty place. */
export type ChoiceTileOwnProps = {
  variant?: ChoiceTileVariantProps["variant"];
  /** `add`: take the whole row on phones. */
  wide?: boolean;
  /** Selected state of a toggle. Omit for plain actions. */
  pressed?: boolean;
  /** Another tile of the group is selected. */
  dimmed?: boolean;
  children?: React.ReactNode;
};

export type ChoiceTileProps = ChoiceTileOwnProps &
  Pick<React.ButtonHTMLAttributes<HTMLButtonElement>, "onClick" | "aria-label">;
