import { cn } from "../../../../../utils/cn.js";
import { dialogSectionVariants } from "./DialogSection.variants.js";
import type { DialogSectionProps } from "./DialogSection.type.js";

/** Header / toolbar / body / list / footer band with the dialog spacing. */
export function DialogSection({
  variant,
  children,
  ...rest
}: DialogSectionProps) {
  return (
    <div className={cn(dialogSectionVariants({ variant }))} {...rest}>
      {children}
    </div>
  );
}
