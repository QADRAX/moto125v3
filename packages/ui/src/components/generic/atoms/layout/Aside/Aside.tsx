import { cn } from "../../../../../utils/cn.js";
import { asideVariants } from "./Aside.variants.js";
import type { AsideProps } from "./Aside.type.js";

/** Semantic `<aside>` landmark with optional drawer chrome. */
export function Aside({
  children,
  variant = "default",
  open = false,
  className,
  ...rest
}: AsideProps) {
  return (
    <aside
      className={cn(asideVariants({ variant, open }), className)}
      {...rest}
    >
      {children}
    </aside>
  );
}
