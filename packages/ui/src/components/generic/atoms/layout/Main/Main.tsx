import { cn } from "../../../../../utils/cn.js";
import { sxToClassName } from "../../../../../utils/sx.js";
import type { MainProps } from "./Main.type.js";

/** Semantic `<main>` landmark. Prefer over Box component="main". */
export function Main({ children, className, flex }: MainProps) {
  return (
    <main className={cn(sxToClassName({ flex }), className)}>{children}</main>
  );
}
