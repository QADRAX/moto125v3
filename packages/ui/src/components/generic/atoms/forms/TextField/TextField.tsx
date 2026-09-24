import * as React from "react";
import { Box } from "../../layout/Box/Box.js";
import { Stack } from "../../layout/Stack/Stack.js";
import { cn } from "../../../../../utils/cn.js";
import { sxToClassName } from "../../../../../utils/sx.js";
import { textFieldVariants } from "./TextField.variants.js";
import type { TextFieldProps } from "./TextField.type.js";

/** Single-line text input with optional trailing adornment slot. */
export const TextField = React.forwardRef<HTMLInputElement, TextFieldProps>(
  function TextField(
    {
      className,
      sx,
      slotProps,
      endAdornment,
      adornment,
      mb,
      maxWidth,
      width,
      ...rest
    },
    ref,
  ) {
    const hasEnd = Boolean(endAdornment) || adornment === "end";

    return (
      <Box
        mb={mb}
        maxWidth={maxWidth}
        sx={{
          position: "relative",
          flex: 1,
          ...(width ? { width } : { width: "full" }),
        }}
        className={cn(className)}
      >
        <input
          ref={ref}
          className={cn(
            textFieldVariants({ adornment: hasEnd ? "end" : "none" }),
            sxToClassName(sx),
            slotProps?.input?.className,
          )}
          {...rest}
        />
        {endAdornment ? (
          <Stack
            component="span"
            className={slotProps?.adornment?.className}
            align="center"
            sx={{
              pointerEvents: "none",
              position: "absolute",
              right: "sm",
              inset: "y0",
            }}
          >
            {endAdornment}
          </Stack>
        ) : null}
      </Box>
    );
  },
);
