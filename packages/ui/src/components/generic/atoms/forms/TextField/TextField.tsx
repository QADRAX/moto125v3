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
      sx,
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
        <input
          ref={ref}
          className={cn(
            textFieldVariants({
              adornment: hasEnd ? "end" : "none",
              density,
            }),
            sxToClassName({ minWidth, border, bg, fontSize, ...sx }),
          )}
          {...rest}
        />
        {endAdornment ? (
          <Stack
            component="span"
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
