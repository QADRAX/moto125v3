"use client";

import * as React from "react";
import { cn } from "../../../../../utils/cn.js";
import { sxToClassName } from "../../../../../utils/sx.js";
import {
  textColorOverride,
  textVariants,
  textWeightVariants,
} from "./Text.variants.js";
import type { TextProps } from "./Text.type.js";
import { anchorVariants } from "../../actions/Anchor/Anchor.variants.js";
import { Anchor } from "../../actions/Anchor/Anchor.js";
import type { TypeScale } from "../shared/typeScale.js";

/** Body, muted, and caption text using theme font and color tokens. */
export const Text = React.forwardRef(function Text(
  props: TextProps,
  ref: React.Ref<Element>,
) {
  const {
    component,
    sx,
    variant = "body",
    tone,
    weight,
    textTransform,
    mt,
    mb,
    my,
    ml,
    mr,
    px,
    py,
    pt,
    pb,
    opacity,
    italic,
    select,
    lineClamp,
    leading,
    textAlign,
    truncate,
    maxWidth,
    grow,
    shrink,
    minWidthZero,
    display,
    visibleFrom,
    inlineFrom,
    href,
    underline,
    textUnderline,
    target,
    rel,
    children,
    style,
    ...rest
  } = props;

  const shownOpacity = opacity === "full" ? 1 : opacity === "none" ? 0 : 0.8;
  // Media-query + dock-compact CSS owns visibility (see theme.css data-ui-inline-from).
  const inlineRevealAttrs =
    inlineFrom != null
      ? ({
          "data-ui-inline-from": inlineFrom,
          style: {
            ["--ui-inline-label-opacity" as string]: String(shownOpacity),
            ...style,
          } as React.CSSProperties,
        } as const)
      : null;
  const sxOpacity = inlineRevealAttrs ? undefined : opacity;
  const sxMaxWidth = inlineRevealAttrs ? undefined : maxWidth;
  const mergedStyle = inlineRevealAttrs
    ? inlineRevealAttrs.style
    : style
      ? (style as React.CSSProperties)
      : undefined;

  if (href != null) {
    return (
      <Anchor
        ref={ref as never}
        href={href}
        underline={underline}
        typography={variant as TypeScale}
        tone={tone ?? undefined}
        target={target}
        rel={rel}
        className={cn(
          weight ? textWeightVariants({ weight }) : null,
          minWidthZero && "min-w-0",
          sxToClassName({
            mt,
            mb,
            my,
            ml,
            mr,
            px,
            py,
            pt,
            pb,
            opacity: sxOpacity,
            italic,
            select,
            lineClamp,
            leading,
            textAlign,
            truncate,
            maxWidth: sxMaxWidth,
            grow,
            shrink,
            display,
            visibleFrom,
            textTransform,
            ...sx,
          }),
        )}
        style={mergedStyle}
        {...(inlineFrom != null
          ? { "data-ui-inline-from": inlineFrom }
          : undefined)}
        {...(rest as object)}
      >
        {children}
      </Anchor>
    );
  }

  const Component = component ?? "p";

  return (
    <Component
      ref={ref as never}
      className={cn(
        textVariants({ variant }),
        tone ? textColorOverride({ color: tone }) : null,
        weight ? textWeightVariants({ weight }) : null,
        textUnderline ? anchorVariants({ underline: textUnderline }) : null,
        minWidthZero && "min-w-0",
        sxToClassName({
          mt,
          mb,
          my,
          ml,
          mr,
          px,
          py,
          pt,
          pb,
          opacity: sxOpacity,
          italic,
          select,
          lineClamp,
          leading,
          textAlign,
          truncate,
          maxWidth: sxMaxWidth,
          grow,
          shrink,
          display,
          visibleFrom,
          textTransform,
          ...sx,
        }),
      )}
      style={mergedStyle}
      {...(inlineFrom != null
        ? { "data-ui-inline-from": inlineFrom }
        : undefined)}
      {...rest}
    >
      {children}
    </Component>
  );
}) as <C extends React.ElementType = "p">(
  props: TextProps<C> & { ref?: React.Ref<Element> },
) => React.ReactElement | null;
