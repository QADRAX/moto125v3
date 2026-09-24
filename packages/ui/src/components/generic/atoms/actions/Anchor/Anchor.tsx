"use client";

import * as React from "react";
import { cn } from "../../../../../utils/cn.js";
import { sxToClassName } from "../../../../../utils/sx.js";
import { useUi } from "../../../../../contexts/UiProvider/UiProvider.js";
import {
  typeColor,
  typeScale,
  type TypeColor,
  type TypeScale,
} from "../../typography/shared/typeScale.js";
import { anchorVariants } from "./Anchor.variants.js";
import type { AnchorProps } from "./Anchor.type.js";

const defaultToneForTypography: Record<TypeScale, TypeColor | undefined> = {
  body: "default",
  muted: "muted",
  caption: "muted",
  overline: "muted",
  meta: "muted",
  label: "primary",
  subtitle: "heading",
};

/** Themed text link with typography presets (MUI Link-like). */
export const Anchor = React.forwardRef(function Anchor(
  props: AnchorProps,
  ref: React.Ref<Element>,
) {
  const { Link } = useUi();
  const {
    component,
    className,
    sx,
    variant = "default",
    underline = "none",
    typography,
    tone,
    breakWords,
    px,
    py,
    display,
    hoverBg,
    transition,
    group,
    shrink,
    children,
    href,
    ...rest
  } = props;

  const Component = (component ??
    (href != null ? Link : "a")) as React.ElementType;

  const resolvedTone: TypeColor | undefined =
    tone ??
    (variant === "inherit"
      ? "inherit"
      : typography
        ? defaultToneForTypography[typography]
        : "heading");

  return (
    <Component
      ref={ref as never}
      href={href}
      className={cn(
        anchorVariants({ variant, underline }),
        typography ? typeScale({ scale: typography }) : null,
        resolvedTone ? typeColor({ color: resolvedTone }) : null,
        sxToClassName({
          breakWords: breakWords || undefined,
          px,
          py,
          display,
          hoverBg,
          transition,
          group,
          shrink,
          ...sx,
        }),
        className,
      )}
      {...rest}
    >
      {children}
    </Component>
  );
}) as <C extends React.ElementType = "a">(
  props: AnchorProps<C> & { ref?: React.Ref<Element> },
) => React.ReactElement | null;
