import * as React from "react";
import { Box } from "../../../atoms/layout/Box/Box.js";
import { cn } from "../../../../../utils/cn.js";

const DEFAULT_STICKY_TOP = "var(--moto125-header-offset, 3.5rem)";

export type CatalogFilterShellProps = {
  children: React.ReactNode;
  className?: string;
  /** Skip elevated sticky chrome (used inside CatalogBrowseLayout). */
  embedded?: boolean;
  stickyTop?: string;
  "aria-label"?: string;
};

/** Elevated sticky shell for standalone catalog filter bars. */
export function CatalogFilterShell({
  children,
  className,
  embedded = false,
  stickyTop = DEFAULT_STICKY_TOP,
  "aria-label": ariaLabel,
}: CatalogFilterShellProps) {
  if (embedded) {
    return (
      <div className={className} aria-label={ariaLabel}>
        {children}
      </div>
    );
  }

  return (
    <Box
      className={className}
      mb="md"
      position="sticky"
      border="default"
      rounded="none"
      bg="surface"
      p="sm"
      shadow="md"
      style={{ top: stickyTop, zIndex: 40 }}
      aria-label={ariaLabel}
    >
      {children}
    </Box>
  );
}

/** Shared square toggle style for availability / facet quick filters. */
export function catalogFilterToggleClass(on: boolean): string {
  return cn(
    "inline-flex h-9 items-center rounded-none border px-2 text-xs font-medium",
    on
      ? "border-[var(--color-primary)] bg-[var(--color-primary)]/10 text-[var(--color-primary)]"
      : "border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-heading)]",
  );
}

/** Full-width clear-filters control for the overlay panel. */
export function catalogFilterClearClass(): string {
  return cn(
    "inline-flex h-9 w-full items-center justify-center rounded-none border px-2 text-xs font-medium",
    "border-[var(--color-border)] text-[var(--color-heading)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]",
  );
}

/** Labeled row for a single filter dimension inside the overlay panel. */
export function CatalogFilterField({
  label,
  children,
  className,
}: {
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-1", className)}>
      <span className="text-[10px] font-bold uppercase tracking-wide text-[var(--color-muted)]">
        {label}
      </span>
      <div className="flex flex-wrap items-center gap-1.5">{children}</div>
    </div>
  );
}
