"use client";

import { cn } from "../../../../../utils/cn.js";
import { usePaneDrag, useScrollEnds } from "./ScrollPane.hooks.js";
import { scrollPaneVariants } from "./ScrollPane.variants.js";
import type { ScrollPaneProps } from "./ScrollPane.type.js";

/** Content that scrolls up and down: swipe it, turn the wheel, or drag it with a mouse. */
export function ScrollPane({
  children,
  fill = false,
  ...rest
}: ScrollPaneProps) {
  const { ref, more, measure } = useScrollEnds();
  usePaneDrag(ref);
  return (
    <div
      ref={ref}
      onScroll={measure}
      className={cn(scrollPaneVariants({ fill, ...more }))}
      {...rest}
    >
      {children}
    </div>
  );
}
