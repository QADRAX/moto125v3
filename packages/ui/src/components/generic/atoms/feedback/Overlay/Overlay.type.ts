import type * as React from "react";
import type { PolymorphicProps } from "../../../../../types/polymorphic.js";
import type { Sx } from "../../../../../utils/sx.js";
import type { OverlayVariantProps } from "./Overlay.variants.js";

/** Props for a full-viewport backdrop rendered through {@link Portal}. */
export type OverlayOwnProps = OverlayVariantProps & {
  className?: string;
  classes?: { root?: string };
  sx?: Sx;
  /** When false, nothing is rendered. */
  open?: boolean;
  /** Called when the backdrop receives a click (dismiss). */
  onClose?: () => void;
  children?: React.ReactNode;
};

export type OverlayProps<C extends React.ElementType = "div"> = PolymorphicProps<
  C,
  OverlayOwnProps
>;
