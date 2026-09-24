import type * as React from "react";
import type { FacetOption } from "../../../../../utils/catalog/types.js";

export type FacetSelectProps = {
  label: string;
  name: string;
  options: FacetOption[];
  value?: string;
  /** Placeholder / “all” option label. */
  allLabel?: string;
  className?: string;
  /** When provided with form GET, native submit works; else onChange. */
  onChange?: (value: string) => void;
};

/** Native select for a single-value facet (GET forms or controlled). */
export function FacetSelect({
  label,
  name,
  options,
  value = "",
  allLabel = "Todas",
  className,
  onChange,
}: FacetSelectProps) {
  return (
    <label className={className ?? "inline-flex flex-col gap-1 text-xs"}>
      <span className="font-medium uppercase tracking-wide text-[var(--color-muted)]">
        {label}
      </span>
      <select
        name={name}
        value={value}
        className="rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-2 py-1.5 text-sm text-[var(--color-heading)]"
        onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
          onChange?.(e.target.value)
        }
      >
        <option value="">{allLabel}</option>
        {options.map((o) => (
          <option key={o.value} value={o.value} disabled={o.count === 0}>
            {o.label} ({o.count})
          </option>
        ))}
      </select>
    </label>
  );
}
