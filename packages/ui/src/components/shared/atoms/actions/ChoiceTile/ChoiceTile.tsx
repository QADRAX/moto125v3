import { cn } from "../../../../../utils/cn.js";
import { choiceTileVariants } from "./ChoiceTile.variants.js";
import type { ChoiceTileProps } from "./ChoiceTile.type.js";

/** Button that looks like the thing it picks: a drawing, a logo or an empty card. */
export function ChoiceTile({
  variant,
  wide,
  pressed,
  dimmed,
  children,
  ...rest
}: ChoiceTileProps) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      className={cn(choiceTileVariants({ variant, wide, pressed, dimmed }))}
      {...rest}
    >
      {children}
    </button>
  );
}
