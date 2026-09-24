import { cn } from "../../../../../utils/cn.js";
import { appHeaderVariants } from "./AppHeader.variants.js";
import type { AppHeaderProps } from "./AppHeader.type.js";

/** Site chrome header bar (`<header>`). Prefer over Box component="header". */
export function AppHeader({
  children,
  className,
  id,
  sticky = true,
}: AppHeaderProps) {
  return (
    <header id={id} className={cn(appHeaderVariants({ sticky }), className)}>
      {children}
    </header>
  );
}
