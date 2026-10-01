import type * as React from "react";
import type { PolymorphicProps } from "../../../../../types/polymorphic.js";
import type { MenuTriggerVariantProps } from "./MenuTrigger.variants.js";

export type MenuTriggerOwnProps = {
  children: React.ReactNode;
  active?: boolean;
  layout?: MenuTriggerVariantProps["layout"];
  type?: "button" | "submit" | "reset";
  title?: string;
  "aria-label"?: string;
  "aria-expanded"?: boolean;
  "aria-haspopup"?: React.AriaAttributes["aria-haspopup"];
  "aria-pressed"?: boolean;
};

export type MenuTriggerProps<C extends React.ElementType = "button"> =
  PolymorphicProps<C, MenuTriggerOwnProps>;
