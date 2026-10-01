import * as React from "react";
import { cn } from "../../../../../utils/cn.js";
import { selectVariants } from "./Select.variants.js";
import type { SelectProps } from "./Select.type.js";

/** Themed native select — compose {@link Option} children. */
export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  function Select(
    { size = "sm", variant = "outlined", children, ...rest },
    ref,
  ) {
    return (
      <select
        ref={ref}
        className={cn(selectVariants({ size, variant }))}
        {...rest}
      >
        {children}
      </select>
    );
  },
);
