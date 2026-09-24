import * as React from "react";
import { Text } from "../../typography/Text/Text.js";
import { cn } from "../../../../../utils/cn.js";
import { sxToClassName } from "../../../../../utils/sx.js";
import type { FigureProps } from "./Figure.type.js";

/** Semantic figure wrapper with optional figcaption. */
export const Figure = React.forwardRef(function Figure(
  props: FigureProps,
  ref: React.Ref<Element>,
) {
  const {
    component: Component = "figure",
    className,
    sx,
    caption,
    captionSx,
    slotProps,
    children,
    ...rest
  } = props;

  return (
    <Component
      ref={ref as never}
      className={cn(
        sxToClassName({
          position: "relative",
          p: "none",
          m: "none",
          ...sx,
        }),
        className,
      )}
      {...rest}
    >
      {children}
      {caption != null && caption !== false ? (
        <Text
          component="figcaption"
          variant="caption"
          className={slotProps?.caption?.className}
          sx={{ mt: "sm", textAlign: "center", ...captionSx }}
        >
          {caption}
        </Text>
      ) : null}
    </Component>
  );
}) as <C extends React.ElementType = "figure">(
  props: FigureProps<C> & { ref?: React.Ref<Element> },
) => React.ReactElement | null;
