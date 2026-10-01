import * as React from "react";
import { cn } from "../../../../../utils/cn.js";
import { sxToClassName } from "../../../../../utils/sx.js";
import { boxShellVariants } from "./Box.variants.js";
import type { BoxProps } from "./Box.type.js";

/** Polymorphic layout box styled via design tokens. */
export const Box = React.forwardRef(function Box(
  props: BoxProps,
  ref: React.Ref<Element>,
) {
  const {
    component: Component = "div",
    sx,
    shell,
    mt,
    mb,
    pt,
    pb,
    pl,
    pr,
    px,
    py,
    p,
    mx,
    my,
    ml,
    mr,
    spaceY,
    maxWidth,
    width,
    height,
    flex,
    grow,
    border,
    bg,
    color,
    fontSize,
    opacity,
    visibility,
    position,
    inset,
    bottom,
    top,
    overflow,
    pointerEvents,
    select,
    objectFit,
    shrink,
    group,
    zIndex,
    rounded,
    shadow,
    aspectRatio,
    display,
    absoluteFill,
    compactHeaderShell,
    hoverScale,
    colSpan,
    colSpanSm,
    colSpanMd,
    colSpanLg,
    truncate,
    minWidthZero,
    cursor,
    scrollbarNone,
    nowrap,
    children,
    ...rest
  } = props;

  const resolvedShell =
    shell ?? (compactHeaderShell ? "compactHeader" : "none");

  return (
    <Component
      ref={ref as never}
      className={cn(
        boxShellVariants({ shell: resolvedShell }),
        minWidthZero && "min-w-0",
        sxToClassName({
          mt,
          mb,
          pt,
          pb,
          pl,
          pr,
          px,
          py,
          p,
          mx,
          my,
          ml,
          mr,
          spaceY,
          maxWidth,
          width,
          height,
          flex,
          grow,
          border,
          bg,
          color,
          fontSize,
          opacity,
          visibility,
          position,
          inset,
          bottom,
          top,
          overflow,
          pointerEvents,
          select,
          objectFit,
          shrink,
          group,
          zIndex,
          rounded,
          shadow,
          aspectRatio,
          display,
          absoluteFill,
          hoverScale,
          colSpan,
          colSpanSm,
          colSpanMd,
          colSpanLg,
          truncate,
          cursor,
          scrollbarNone,
          nowrap,
          ...sx,
        }),
      )}
      {...rest}
    >
      {children}
    </Component>
  );
}) as <C extends React.ElementType = "div">(
  props: BoxProps<C> & { ref?: React.Ref<Element> },
) => React.ReactElement | null;
