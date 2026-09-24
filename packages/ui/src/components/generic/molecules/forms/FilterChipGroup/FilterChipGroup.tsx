import type * as React from "react";

export type FilterChipGroupProps = {
  label?: string;
  children: React.ReactNode;
  className?: string;
};

/** Labeled wrap row of filter chips. */
export function FilterChipGroup({
  label,
  children,
  className,
}: FilterChipGroupProps) {
  return (
    <div className={className}>
      {label ? (
        <div className="mb-1.5 text-xs font-medium uppercase tracking-wide text-[var(--color-muted)]">
          {label}
        </div>
      ) : null}
      <div className="flex flex-wrap gap-2">{children}</div>
    </div>
  );
}
