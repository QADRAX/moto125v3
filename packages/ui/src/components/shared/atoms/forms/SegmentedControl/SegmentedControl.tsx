"use client";

import * as React from "react";
import { cn } from "../../../../../utils/cn.js";
import type { SegmentedControlProps } from "./SegmentedControl.type.js";

/** One switch with equal sides and a thumb that slides to the chosen one. */
export function SegmentedControl({
  options,
  value,
  onValueChange,
  ...rest
}: SegmentedControlProps) {
  const name = React.useId();
  const index = value == null ? -1 : options.indexOf(value);
  return (
    <div
      role="radiogroup"
      className="relative grid h-11 shrink-0 auto-cols-fr grid-flow-col rounded-full bg-[var(--color-surface-2)] p-1"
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
            "relative flex cursor-pointer items-center justify-center rounded-full px-3 font-heading text-[15px] leading-none font-bold transition-colors select-none sm:px-5 has-focus-visible:ring-2 has-focus-visible:ring-[var(--color-focus)]",
            option === value
              ? "text-[var(--color-heading)]"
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
          {option}
        </label>
      ))}
    </div>
  );
}
