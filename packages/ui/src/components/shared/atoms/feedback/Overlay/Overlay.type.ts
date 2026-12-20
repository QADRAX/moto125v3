import type * as React from "react";
import type { PolymorphicProps } from "../../../../../types/polymorphic.js";
import type { Sx } from "../../../../../utils/sx.js";
import type { LayoutSx } from "../../../../../sx/types/layout.js";
import type { OverlayVariantProps } from "./Overlay.variants.js";

/** Props for a full-viewport backdrop rendered through {@link Portal}. */
export type OverlayOwnProps = {
  /** Dark scrim with centered content vs lighter dismissible backdrop. */
  variant?: OverlayVariantProps["variant"];
  /** Additional CSS class names on the overlay root. */
  /** Theme-aware layout and color overrides. */
  sx?: Sx;
  zIndex?: LayoutSx["zIndex"];
  /** When false, it fades out and then nothing is rendered. */
  open?: boolean;
  /** Called when the backdrop receives a click (dismiss). */
  onClose?: () => void;
  /** Content rendered inside the overlay (e.g. dialog). */
  children?: React.ReactNode;
};

export type OverlayProps<C extends React.ElementType = "div"> =
  PolymorphicProps<C, OverlayOwnProps>;
