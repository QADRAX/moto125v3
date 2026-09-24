import * as React from "react";
import { cn } from "../../../../../utils/cn.js";
import { sxToClassName } from "../../../../../utils/sx.js";
import type { BoxProps } from "./Box.type.js";

/** Polymorphic layout box styled via design tokens. */
export const Box = React.forwardRef(function Box(
  props: BoxProps,
  ref: React.Ref<Element>,
) {
  const {
    component: Component = "div",
    className,
    sx,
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
    opacity,
    visibility,
    position,
    inset,
    bottom,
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
    children,
    ...rest
  } = props;

  return (
    <Component
      ref={ref as never}
      className={cn(
        compactHeaderShell &&
          "compact-header z-50 border-b-[3px] border-[var(--color-primary)] bg-white",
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
          opacity,
          visibility,
          position,
          inset,
          bottom,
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
          ...sx,
        }),
        className,
      )}
      {...rest}
    >
      {children}
    </Component>
  );
}) as <C extends React.ElementType = "div">(
  props: BoxProps<C> & { ref?: React.Ref<Element> },
) => React.ReactElement | null;
