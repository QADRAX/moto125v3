import { cn } from "../../../../../utils/cn.js";
import type { MeterBarProps } from "./MeterBar.type.js";

/** Decorative comparison bar. */
export function MeterBar({ value, highlight = false }: MeterBarProps) {
  return (
    <span
      aria-hidden="true"
      className="flex h-2 w-full bg-[var(--color-surface-2)]"
    >
      <span
        className={cn(
          "ui-bar-in block h-full origin-left",
          highlight
            ? "bg-[var(--color-primary)]"
            : "bg-[var(--color-border-strong)]",
        )}
        style={{ width: `${value}%` }}
      />
    </span>
  );
}
