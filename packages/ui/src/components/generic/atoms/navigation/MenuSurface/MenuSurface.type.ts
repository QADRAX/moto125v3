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
};

export type MenuSurfaceProps = MenuSurfaceOwnProps &
  Omit<React.ComponentProps<"div">, keyof MenuSurfaceOwnProps | "children">;
