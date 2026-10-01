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
    href,
    underline,
    textUnderline,
    target,
    rel,
    children,
    ...rest
  } = props;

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
            display,
            visibleFrom,
            textTransform,
            ...sx,
          }),
        )}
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
        textUnderline
          ? anchorVariants({ underline: textUnderline })
          : null,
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
          display,
          visibleFrom,
          textTransform,
          ...sx,
        }),
      )}
      {...rest}
    >
      {children}
    </Component>
  );
}) as <C extends React.ElementType = "p">(
  props: TextProps<C> & { ref?: React.Ref<Element> },
) => React.ReactElement | null;
