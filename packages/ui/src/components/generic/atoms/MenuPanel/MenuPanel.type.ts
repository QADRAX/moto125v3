import type * as React from "react";
import type { PolymorphicProps } from "../../../../types/polymorphic.js";
import type { Sx } from "../../../../utils/sx.js";
import type { MenuPanelVariantProps } from "./MenuPanel.variants.js";

export type MenuPanelOwnProps = MenuPanelVariantProps & {
  className?: string;
  classes?: { root?: string };
  sx?: Sx;
};

export type MenuPanelProps<C extends React.ElementType = "div"> =
  PolymorphicProps<C, MenuPanelOwnProps>;
