import * as React from "react";
import { cn } from "../../../../../utils/cn.js";
import { sxToClassName } from "../../../../../utils/sx.js";
import { listVariants } from "./List.variants.js";
import type { ListProps } from "./List.type.js";

/** Semantic list (`ul`) — prefer over Stack/Box component="ul". */
export const List = React.forwardRef(function List(
  props: ListProps,
  ref: React.Ref<Element>,
) {
  const {
    component: Component = "ul",
    sx,
    gap = "sm",
    direction = "column",
    align,
    justify,
    wrap,
    divided,
    children,
    ...rest
  } = props;

  return (
    <Component
      ref={ref as never}
      role="list"
      className={cn(
        listVariants({
          direction,
          gap: gap as "none" | "xs" | "sm" | "md" | "lg" | "xl",
          align,
          justify,
          divided,
        }),
        wrap && "flex-wrap",
        sxToClassName(sx),
      )}
      {...rest}
    >
      {children}
    </Component>
  );
}) as <C extends React.ElementType = "ul">(
  props: ListProps<C> & { ref?: React.Ref<Element> },
) => React.ReactElement | null;
