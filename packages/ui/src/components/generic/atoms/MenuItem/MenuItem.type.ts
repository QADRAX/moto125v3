import type * as React from "react";
import type { Sx } from "../../../../utils/sx.js";

export type MenuItemProps = {
  href: string;
  children: React.ReactNode;
  className?: string;
  classes?: { root?: string };
  sx?: Sx;
};
