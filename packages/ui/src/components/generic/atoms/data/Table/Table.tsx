import * as React from "react";
import { cn } from "../../../../../utils/cn.js";
import { sxToClassName } from "../../../../../utils/sx.js";
import { Box } from "../../layout/Box/Box.js";
import type { TableProps } from "./Table.type.js";

/** Semantic HTML table with design-token styling. Prefer over Box component="table". */
export const Table = React.forwardRef(function Table(
  props: TableProps,
  ref: React.Ref<Element>,
) {
  const {
    component: Component = "table",
    className,
    sx,
    stickyScroll = false,
    mx,
    maxWidth,
    children,
    ...rest
  } = props;

  const table = (
    <Component
      ref={ref as never}
      className={cn(
        sxToClassName({
          width: "full",
          textAlign: "center",
          borderCollapse: "separate",
          borderSpacing: "none",
          shadow: "sm",
          mx,
          maxWidth,
          ...sx,
        }),
        className,
      )}
      {...rest}
    >
      {children}
    </Component>
  );

  if (!stickyScroll) return table;

  return <Box sx={{ overflow: "xAuto" }}>{table}</Box>;
}) as <C extends React.ElementType = "table">(
  props: TableProps<C> & { ref?: React.Ref<Element> },
) => React.ReactElement | null;
