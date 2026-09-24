import * as React from "react";
import { Anchor } from "../../actions/Anchor/Anchor.js";
import type { CardActionAreaProps } from "./CardActionArea.type.js";

export function CardActionArea({
  children,
  className,
  sx,
  ...rest
}: CardActionAreaProps) {
  return (
    <Anchor
      variant="inherit"
      sx={{
        group: true,
        position: "relative",
        display: "block",
        height: "full",
        noUnderline: true,
        color: "inherit",
        ...sx,
      }}
      className={className}
      {...rest}
    >
      {children}
    </Anchor>
  );
}
