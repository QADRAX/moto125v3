import type * as React from "react";
import type { PolymorphicProps } from "../../../../types/polymorphic.js";
import type { Sx } from "../../../../utils/sx.js";

export type OverlayOwnProps = {
  className?: string;
  classes?: { root?: string };
  sx?: Sx;
  /** Scrim + center content (lightbox). */
  variant?: "scrim" | "backdrop";
  open?: boolean;
  onClose?: () => void;
  children?: React.ReactNode;
};

export type OverlayProps<C extends React.ElementType = "div"> = PolymorphicProps<
  C,
  OverlayOwnProps
>;
