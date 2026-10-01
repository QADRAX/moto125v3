"use client";

import * as React from "react";
import { cn } from "../../../../../utils/cn.js";
import { menuTriggerVariants } from "./MenuTrigger.variants.js";
import type { MenuTriggerProps } from "./MenuTrigger.type.js";

/** Compact bordered trigger for facet dropdowns. */
export function MenuTrigger<C extends React.ElementType = "button">(
  props: MenuTriggerProps<C>,
) {
  const {
    component: Component = "button",
    active = false,
    layout = "icon",
    type = "button",
    children,
    ...rest
  } = props;

  return (
    <Component
      {...(Component === "button" ? { type } : {})}
      className={cn(menuTriggerVariants({ active, layout }))}
      {...rest}
    >
      {children}
    </Component>
  );
}
