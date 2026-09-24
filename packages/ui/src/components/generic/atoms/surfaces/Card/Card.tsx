import * as React from "react";
import { cn } from "../../../../../utils/cn.js";
import { sxToClassName } from "../../../../../utils/sx.js";
import { cardVariants } from "./Card.variants.js";
import type { CardProps } from "./Card.type.js";

/** Surface container for card media, actions, and body content. */
export const Card = React.forwardRef(function Card(
  props: CardProps,
  ref: React.Ref<Element>,
) {
  const {
    component: Component = "article",
    className,
    sx,
    variant = "flat",
    height,
    group,
    rounded,
    children,
    ...rest
  } = props;

  return (
    <Component
      ref={ref as never}
      className={cn(
        cardVariants({ variant }),
        sxToClassName({
          width: "full",
          height,
          group,
          rounded,
          ...sx,
        }),
        className,
      )}
      {...rest}
    >
      {children}
    </Component>
  );
}) as <C extends React.ElementType = "article">(
  props: CardProps<C> & { ref?: React.Ref<Element> },
) => React.ReactElement | null;
