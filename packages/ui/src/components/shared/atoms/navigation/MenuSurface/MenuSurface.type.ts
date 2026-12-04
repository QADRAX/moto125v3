import type * as React from "react";
import type { MenuSurfaceVariantProps } from "./MenuSurface.variants.js";

export type MenuSurfaceOwnProps = {
  children: React.ReactNode;
  placement?: MenuSurfaceVariantProps["placement"];
  align?: MenuSurfaceVariantProps["align"];
  size?: MenuSurfaceVariantProps["size"];
  role?: string;
  "aria-label"?: string;
  "aria-multiselectable"?: boolean;
  /** Opt into square primary scrollbar styling (theme.css). */
  "data-menu-scroll"?: boolean;
  /** `y` = parent expand; `x` = nested flyout. */
  "data-menu-axis"?: "x" | "y";
  /** Presence state for enter/exit motion. */
  "data-state"?: "open" | "closed";
  /** Nested flyout side — sets transform-origin for horizontal motion. */
  "data-flyout"?: "left" | "right";
  /** Marks portaled cascade panels for outside-click ignore. */
  "data-menu-flyout"?: string;
  /** Marks the root menu surface when portaled to body. */
  "data-menu-surface"?: boolean | string;
  /** Anchor growth direction (`down` top chrome, `up` bottom docks). */
  "data-menu-side"?: "down" | "up";
  /** `flush` sm+ trigger-aligned; `sheet` full-width overlay below sm. */
  "data-menu-layout"?: "flush" | "sheet";
  /** Drill-in submenu cover (portaled into the parent sheet). */
  "data-menu-drill"?: string;
};

export type MenuSurfaceProps = MenuSurfaceOwnProps &
  Omit<React.ComponentProps<"div">, keyof MenuSurfaceOwnProps | "children">;
