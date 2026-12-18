import * as React from "react";
import { Box } from "../../layout/Box/Box.js";
import { cn } from "../../../../../utils/cn.js";
import { sxToClassName } from "../../../../../utils/sx.js";
import { textFieldVariants } from "./TextField.variants.js";
import type { TextFieldProps } from "./TextField.type.js";

/** Single-line text input with optional leading / trailing adornments. */
export const TextField = React.forwardRef<HTMLInputElement, TextFieldProps>(
  function TextField(
    {
      sx,
      startAdornment,
      endAdornment,
      adornment,
      density = "comfortable",
      mb,
      maxWidth,
      width,
      flex,
      minWidth,
      border,
      bg,
      fontSize,
      ...rest
    },
    ref,
  ) {
    const hasEnd = Boolean(endAdornment) || adornment === "end";

    return (
      <Box
        mb={mb}
        maxWidth={maxWidth}
        flex={flex ?? 1}
        width={width ?? "full"}
        sx={{ position: "relative" }}
      >
        {startAdornment ? (
          <span
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-y-0 left-0 flex items-center text-[var(--color-muted)]",
              density === "large" ? "pl-4" : "pl-3",
            )}
          >
            {startAdornment}
          </span>
        ) : null}
        <input
          ref={ref}
          className={cn(
            textFieldVariants({
              adornment: hasEnd ? "end" : "none",
              start: Boolean(startAdornment),
              density,
            }),
            sxToClassName({ minWidth, border, bg, fontSize, ...sx }),
          )}
          {...rest}
        />
        {endAdornment ? (
          <span className="pointer-events-none absolute inset-y-0 right-2 flex items-center gap-1 text-[var(--color-muted)] [&>button]:pointer-events-auto">
            {endAdornment}
          </span>
        ) : null}
      </Box>
    );
  },
);
