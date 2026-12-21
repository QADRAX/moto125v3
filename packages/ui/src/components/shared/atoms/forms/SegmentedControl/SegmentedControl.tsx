"use client";

import * as React from "react";
import { cn } from "../../../../../utils/cn.js";
import type { SegmentedControlProps } from "./SegmentedControl.type.js";

/** One switch with equal sides and a thumb that slides to the chosen one. */
export function SegmentedControl({
  options,
  icons,
  value,
  onValueChange,
  ...rest
}: SegmentedControlProps) {
  const name = React.useId();
  const index = value == null ? -1 : options.indexOf(value);
  return (
    <div
      role="radiogroup"
      className="relative grid h-11 w-full shrink-0 auto-cols-fr grid-flow-col rounded-full bg-[var(--color-surface-2)] p-1 sm:w-auto"
      {...rest}
    >
      {index >= 0 ? (
        <span
          aria-hidden="true"
          className="absolute inset-y-1 left-1 rounded-full bg-[var(--color-primary)] transition-transform duration-200 ease-out motion-reduce:transition-none"
          style={{
            width: `calc((100% - 0.5rem) / ${options.length})`,
            transform: `translateX(${index * 100}%)`,
          }}
        />
      ) : null}
      {options.map((option) => (
        <label
          key={option}
          className={cn(
            "relative flex min-w-0 cursor-pointer items-center justify-center gap-1.5 rounded-full px-2 font-heading text-sm sm:text-[15px] leading-none font-bold transition-colors select-none sm:px-5 has-focus-visible:ring-2 has-focus-visible:ring-[var(--color-focus)]",
            option === value
              ? "text-[var(--color-on-primary)]"
              : "text-[var(--color-muted)] hover:text-[var(--color-heading)]",
          )}
        >
          <input
            type="radio"
            name={name}
            className="sr-only"
            checked={option === value}
            onChange={() => onValueChange(option)}
          />
          {icons?.[option]}
          {option}
        </label>
      ))}
    </div>
  );
}
