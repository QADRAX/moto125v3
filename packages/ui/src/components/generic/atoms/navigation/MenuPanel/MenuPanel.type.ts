import type * as React from "react";
import type { PolymorphicProps } from "../../../../../types/polymorphic.js";
import type { Sx } from "../../../../../utils/sx.js";
import type { MenuPanelVariantProps } from "./MenuPanel.variants.js";

/** Props for the absolutely positioned dropdown panel under a menu trigger. */
export type MenuPanelOwnProps = {
  /** Visibility and pointer-events when the menu is open or closed. */
  open?: MenuPanelVariantProps["open"];
  /** Additional CSS class names on the panel. */
  className?: string;
  /** Slot class names keyed by part. */
  classes?: { root?: string };
  /** Theme-aware layout overrides. */
  sx?: Sx;
};

export type MenuPanelProps<C extends React.ElementType = "div"> =
  PolymorphicProps<C, MenuPanelOwnProps>;
