import type * as React from "react";
import type { PolymorphicProps } from "../../../../../types/polymorphic.js";
import type { Sx } from "../../../../../utils/sx.js";
import type { DialogVariantProps } from "./Dialog.variants.js";

/** Props for a modal dialog surface portaled above page content. Pair with Overlay for a scrim. */
export type DialogOwnProps = {
  /** Vertical placement of the dialog panel. */
  placement?: DialogVariantProps["placement"];
  /** Additional CSS class names on the dialog panel. */
  className?: string;
  /** Slot class names keyed by part. */
  classes?: { root?: string };
  /** Theme-aware layout and color overrides. */
  sx?: Sx;
  /** When false, nothing is rendered. */
  open?: boolean;
  /** Optional dismiss handler (typically wired from Overlay). */
  onClose?: () => void;
  /** Accessible name when the dialog has no visible title. */
  "aria-label"?: string;
};

export type DialogProps<C extends React.ElementType = "div"> = PolymorphicProps<
  C,
  DialogOwnProps
>;
