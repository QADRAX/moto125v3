import * as React from "react";
import { cn } from "../../../../../utils/cn.js";
import { sxToClassName } from "../../../../../utils/sx.js";
import { checkboxVariants } from "./Checkbox.variants.js";
import type { CheckboxProps } from "./Checkbox.type.js";

/**
 * Native checkbox with design-system chrome.
 * Pair with a `<label>` or provide `aria-label`.
 */
export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  function Checkbox(
    {
      checked,
      defaultChecked,
      onChange,
      size = "medium",
      disabled,
      className,
      classes,
      sx,
      ...rest
    },
    ref,
  ) {
    return (
      <input
        ref={ref}
        type="checkbox"
        checked={checked}
        defaultChecked={defaultChecked}
        disabled={disabled}
        className={cn(
          checkboxVariants({ size }),
          sxToClassName(sx),
          classes?.root,
          className,
        )}
        onChange={(e) => onChange?.(e.target.checked)}
        {...rest}
      />
    );
  },
);
