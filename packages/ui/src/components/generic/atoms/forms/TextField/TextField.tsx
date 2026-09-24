import * as React from "react";
import { Box } from "../../layout/Box/Box.js";
import { cn } from "../../../../../utils/cn.js";
import { sxToClassName } from "../../../../../utils/sx.js";
import { textFieldVariants } from "./TextField.variants.js";
import type { TextFieldProps } from "./TextField.type.js";

/** Single-line text input with optional trailing adornment slot. */
export const TextField = React.forwardRef<HTMLInputElement, TextFieldProps>(
  function TextField(
    {
      className,
      classes,
      sx,
      endAdornment,
      adornment,
      ...rest
    },
    ref,
  ) {
    const hasEnd = Boolean(endAdornment) || adornment === "end";

    return (
      <Box
        sx={{ position: "relative", flex: 1, width: "full" }}
        className={cn(classes?.root, className)}
      >
        <Box
          component="input"
          ref={ref as never}
          className={cn(
            textFieldVariants({ adornment: hasEnd ? "end" : "none" }),
            sxToClassName(sx),
            classes?.input,
          )}
          {...rest}
        />
        {endAdornment ? (
          <Box
            component="span"
            className={classes?.adornment}
            sx={{
              pointerEvents: "none",
              position: "absolute",
              right: "sm",
              inset: "y0",
              display: "flex",
              alignItems: "center",
            }}
          >
            {endAdornment}
          </Box>
        ) : null}
      </Box>
    );
  },
);
