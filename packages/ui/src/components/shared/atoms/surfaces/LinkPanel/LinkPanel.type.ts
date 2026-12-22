import type * as React from "react";
import type { LinkPanelVariantProps } from "./LinkPanel.variants.js";

/** Props for a wide panel that is one link, with its picture at the side. */
export type LinkPanelOwnProps = {
  href: string;
  /** Host link; `a` by default. */
  component?: React.ElementType;
  /** Photo or logo; the text takes the whole panel without it. */
  picture?: React.ReactNode;
  /** `photo` stacks over the text on phones; `logo` stays at the side. */
  layout?: LinkPanelVariantProps["layout"];
  /** Text at the foot saying where the panel leads. */
  cue: string;
  /** At the start of the foot, such as a price. */
  footer?: React.ReactNode;
  children?: React.ReactNode;
};

export type LinkPanelProps = LinkPanelOwnProps;
