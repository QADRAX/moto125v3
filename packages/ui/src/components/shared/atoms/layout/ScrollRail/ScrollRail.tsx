"use client";

import { cn } from "../../../../../utils/cn.js";
import { ChevronLeftIcon } from "../../icons/ChevronLeftIcon.js";
import { ChevronRightIcon } from "../../icons/ChevronRightIcon.js";
import { useRailDrag, useScrollRail } from "./ScrollRail.hooks.js";
import {
  scrollRailArrowVariants,
  scrollRailVariants,
} from "./ScrollRail.variants.js";
import type { ScrollRailProps } from "./ScrollRail.type.js";

/** Named group of choices in one row: swipe it, or drag it with a mouse. */
export function ScrollRail({ children, ...rest }: ScrollRailProps) {
  const { ref, more, measure, page } = useScrollRail();
  useRailDrag(ref);
  return (
    <div className="relative w-full min-w-0">
      <div
        ref={ref}
        role="group"
        onScroll={measure}
        className={cn(scrollRailVariants(more))}
        {...rest}
      >
        {children}
      </div>
      {more.before ? (
        <button
          type="button"
          tabIndex={-1}
          aria-hidden="true"
          className={cn(scrollRailArrowVariants({ side: "before" }))}
          onClick={() => page(-1)}
        >
          <ChevronLeftIcon />
        </button>
      ) : null}
      {more.after ? (
        <button
          type="button"
          tabIndex={-1}
          aria-hidden="true"
          className={cn(scrollRailArrowVariants({ side: "after" }))}
          onClick={() => page(1)}
        >
          <ChevronRightIcon />
        </button>
      ) : null}
    </div>
  );
}
