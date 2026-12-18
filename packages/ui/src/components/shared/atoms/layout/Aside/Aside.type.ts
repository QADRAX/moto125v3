import type * as React from "react";
import type { AsideVariantProps } from "./Aside.variants.js";

export type AsideOwnProps = {
  children: React.ReactNode;
  variant?: AsideVariantProps["variant"];
  /** Drawer translate state when `variant="drawer"`. */
  open?: boolean;
  ref?: React.Ref<HTMLElement>;
} & Pick<
  React.ComponentPropsWithoutRef<"aside">,
  "id" | "role" | "aria-modal" | "aria-label" | "aria-hidden" | "inert"
>;

export type AsideProps = AsideOwnProps;
