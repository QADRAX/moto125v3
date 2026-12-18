import * as React from "react";
import { cn } from "../../../../../utils/cn.js";
import { sxToClassName } from "../../../../../utils/sx.js";
import type { ListItemProps } from "./ListItem.type.js";

/** Semantic list item (`li`) — prefer over Box component="li". */
export const ListItem = React.forwardRef(function ListItem(
  props: ListItemProps,
  ref: React.Ref<Element>,
) {
  const {
    component: Component = "li",
    sx,
    interactive = false,
    position,
    width,
    textTransform,
    children,
    ...rest
  } = props;

  return (
    <Component
      ref={ref as never}
      className={cn(
        interactive &&
          "relative transition-colors hover:bg-[var(--color-surface-2)]",
        sxToClassName({ position, width, textTransform, ...sx }),
      )}
      {...rest}
    >
      {children}
    </Component>
  );
}) as <C extends React.ElementType = "li">(
  props: ListItemProps<C> & { ref?: React.Ref<Element> },
) => React.ReactElement | null;
