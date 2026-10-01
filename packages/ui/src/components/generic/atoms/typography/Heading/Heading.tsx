import * as React from "react";
import { cn } from "../../../../../utils/cn.js";
import { sxToClassName } from "../../../../../utils/sx.js";
import { textColorOverride } from "../Text/Text.variants.js";
import { headingVariants, levelToTag } from "./Heading.variants.js";
import type { HeadingProps } from "./Heading.type.js";

/** Semantic page heading mapped from `level` to `h1`–`h6` typography. */
export const Heading = React.forwardRef(function Heading(
  props: HeadingProps,
  ref: React.Ref<Element>,
) {
  const {
    component,
    sx,
    level = 2,
    appearance = "default",
    tone,
    mt,
    mb,
    lineClamp,
    leading,
    truncate,
    minWidthZero,
    visibility,
    children,
    ...rest
  } = props;

  const tagLevel = level ?? 2;
  const Component = component ?? levelToTag[tagLevel];
  /**
   * Appearances that ship their own font-size must not also apply `level` size
   * (Tailwind class conflict — e.g. sectionHeader text-lg vs level-2 text-3xl).
   */
  const appearanceOwnsSize =
    appearance !== "default" &&
    appearance !== "card" &&
    appearance !== "section";

  return (
    <Component
      ref={ref as never}
      className={cn(
        headingVariants({
          level: appearanceOwnsSize ? null : tagLevel,
          appearance,
        }),
        tone ? textColorOverride({ color: tone }) : null,
        minWidthZero && "min-w-0",
        sxToClassName({
          mt,
          mb,
          lineClamp,
          leading,
          truncate,
          visibility,
          ...sx,
        }),
      )}
      {...rest}
    >
      {children}
    </Component>
  );
}) as <C extends React.ElementType = "h2">(
  props: HeadingProps<C> & { ref?: React.Ref<Element> },
) => React.ReactElement | null;
