import type * as React from "react";
import type { PolymorphicProps } from "../../../../../types/polymorphic.js";
import type { Sx } from "../../../../../utils/sx.js";
import type { DialogVariantProps } from "./Dialog.variants.js";

/** Props for a modal dialog surface portaled above page content. Pair with Overlay for a scrim. */
export type DialogOwnProps = {
  /** Vertical placement of the dialog panel. */
  placement?: DialogVariantProps["placement"];
  /** Max width: 28rem / 36rem / 42rem / 66rem (default `lg`). */
  size?: DialogVariantProps["size"];
  /** Theme-aware layout and color overrides. */
  sx?: Sx;
  /** When false, it animates out and then nothing is rendered. */
  open?: boolean;
  /** Called on Escape. Wire the same handler to Overlay for backdrop clicks. */
  onClose?: () => void;
  /** Element focused on open. Defaults to the first tabbable one. */
  initialFocusRef?: React.RefObject<HTMLElement | null>;
  /** Accessible name when the dialog has no visible title. */
  "aria-label"?: string;
};

export type DialogProps<C extends React.ElementType = "div"> = PolymorphicProps<
  C,
  DialogOwnProps
>;
