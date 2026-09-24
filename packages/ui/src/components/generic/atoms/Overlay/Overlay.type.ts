import type * as React from "react";
import type { PolymorphicProps } from "../../../../types/polymorphic.js";
import type { Sx } from "../../../../utils/sx.js";
import type { OverlayVariantProps } from "./Overlay.variants.js";

export type OverlayOwnProps = OverlayVariantProps & {
  className?: string;
  classes?: { root?: string };
  sx?: Sx;
  open?: boolean;
  onClose?: () => void;
  children?: React.ReactNode;
};

export type OverlayProps<C extends React.ElementType = "div"> = PolymorphicProps<
  C,
  OverlayOwnProps
>;
