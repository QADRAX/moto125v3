"use client";

import * as React from "react";
import { cn } from "../../../../../utils/cn.js";
import type { FacetOption } from "../../../../../utils/catalog/types.js";
import { normalizeSearchText } from "../../../../../utils/catalog/normalize.js";
import { formatMessage } from "../../../../../messages/merge.js";
import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";
import { FacetIcon } from "../FacetIcon/FacetIcon.js";
import type { FacetIconVariant } from "../FacetIcon/FacetIcon.js";
import { ChevronDownIcon } from "../../../atoms/icons/ChevronDownIcon.js";

export type IconFacetMenuProps = {
  label: string;
  options: FacetOption[];
  selected?: string[];
  single?: boolean;
  onChange: (next: string[] | undefined) => void;
  /** Treat option values as powertrain keys (SVG icons). */
  powertrainIcons?: boolean;
  /** Show brand/class/type PNGs (off by default — price/year/article type stay text-only). */
  showIcons?: boolean;
  /** Strapi icon presentation (marcas / clases / tipos → `plain`). */
  iconVariant?: FacetIconVariant;
  /** Icon-first trigger (default): hide label text, keep aria-label. */
  iconOnly?: boolean;
  /** Stretch trigger to fill the filter field row. */
  fullWidth?: boolean;
  /** Dropdown opens above (`top`) or below (`bottom`, default). */
  placement?: "top" | "bottom";
  /** Sticky text filter inside the panel (e.g. long brand lists). */
  searchable?: boolean;
  /** Placeholder for the search field when `searchable`. */
  searchPlaceholder?: string;
  className?: string;
};

/**
 * Compact custom dropdown listing options with Strapi / powertrain icons.
 * Optional local text filter for long facets (marcas).
 */
export function IconFacetMenu({
  label,
  options,
  selected = [],
  single = false,
  onChange,
  powertrainIcons = false,
  showIcons = false,
  iconVariant = "plain",
  iconOnly = true,
  fullWidth = false,
  placement = "bottom",
  searchable = false,
  searchPlaceholder,
  className,
}: IconFacetMenuProps) {
  const m = useUiMessages();
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const rootRef = React.useRef<HTMLDivElement>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);
  const placeholder = searchPlaceholder ?? m.catalog.facetSearchPlaceholder;
  const iconsOn = powertrainIcons || showIcons;

  const close = React.useCallback(() => {
    setOpen(false);
    setQuery("");
  }, []);

  React.useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) close();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (searchable && query.trim()) {
        e.preventDefault();
        setQuery("");
        inputRef.current?.focus();
        return;
      }
      close();
    };
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, close, searchable, query]);

  React.useEffect(() => {
    if (!open || !searchable) return;
    const t = window.setTimeout(() => inputRef.current?.focus(), 0);
    return () => window.clearTimeout(t);
  }, [open, searchable]);

  const selectedSet = new Set(selected);
  const firstSelected = options.find((o) => selectedSet.has(o.value));
  const count = selected.length;
  const preview = firstSelected ?? options[0];

  const needle = normalizeSearchText(query);
  const visible = !searchable || !needle
    ? options
    : options.filter(
        (o) =>
          normalizeSearchText(o.label).includes(needle) ||
          normalizeSearchText(o.value).includes(needle),
      );

  const toggle = (value: string) => {
    if (single) {
      const next = selectedSet.has(value) ? undefined : [value];
      onChange(next);
      close();
      return;
    }
    const next = new Set(selected);
    if (next.has(value)) next.delete(value);
    else next.add(value);
    const arr = Array.from(next);
    onChange(arr.length ? arr : undefined);
  };

  return (
    <div
      ref={rootRef}
      className={cn("relative shrink-0", fullWidth && "w-full", className)}
    >
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={formatMessage(m.catalog.openFacet, { label })}
        title={label}
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "inline-flex h-9 items-center gap-1 rounded-none border px-2 text-xs font-medium",
          iconOnly && !fullWidth ? "min-w-9 justify-center" : "max-w-[12rem]",
          fullWidth && "w-full max-w-none justify-between",
          count
            ? "border-[var(--color-primary)] bg-[var(--color-primary)]/10 text-[var(--color-primary)]"
            : "border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-heading)]",
        )}
      >
        {iconsOn && preview && (powertrainIcons || preview.iconUrl) ? (
          <FacetIcon
            iconUrl={preview.iconUrl}
            powertrainValue={powertrainIcons ? preview.value : undefined}
            label={preview.label}
            size="sm"
            variant={powertrainIcons ? "tile" : iconVariant}
          />
        ) : !fullWidth && iconOnly ? (
          <span className="text-[10px] font-bold uppercase opacity-70">
            {label.slice(0, 2)}
          </span>
        ) : null}
        {!iconOnly || fullWidth ? (
          <span className="min-w-0 flex-1 truncate text-left">
            {fullWidth
              ? count > 1
                ? formatMessage(m.catalog.selectedCount, { count })
                : count > 0 && preview
                  ? preview.label
                  : "—"
              : label}
          </span>
        ) : null}
        {count > 0 && !fullWidth ? (
          <span className="tabular-nums text-[10px] opacity-80">{count}</span>
        ) : null}
        {!iconOnly || fullWidth ? (
          <ChevronDownIcon size={12} className="shrink-0 opacity-50" />
        ) : null}
      </button>

      {open ? (
        <div
          className={cn(
            "absolute z-30 flex flex-col rounded-none border border-[var(--color-border)] bg-[var(--color-surface)] shadow-md",
            fullWidth
              ? "left-0 right-0 w-full"
              : "left-0 w-[min(20rem,calc(100vw-2rem))]",
            placement === "top" ? "bottom-full mb-1" : "top-full mt-1",
            searchable ? "max-h-80" : "max-h-72",
          )}
        >
          {searchable ? (
            <div className="sticky top-0 z-10 shrink-0 border-b border-[var(--color-border)] bg-[var(--color-surface)] p-1.5">
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={placeholder}
                aria-label={placeholder}
                className={cn(
                  "h-8 w-full rounded-none border border-[var(--color-border)] bg-[var(--color-surface)] px-2 text-sm text-[var(--color-heading)]",
                  "placeholder:text-[var(--color-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]",
                )}
                onClick={(e) => e.stopPropagation()}
                onKeyDown={(e) => {
                  if (e.key !== "Escape") return;
                  e.stopPropagation();
                  if (query.trim()) {
                    e.preventDefault();
                    setQuery("");
                    return;
                  }
                  close();
                }}
              />
            </div>
          ) : null}

          <div
            role="listbox"
            aria-multiselectable={!single}
            aria-label={label}
            className="min-h-0 flex-1 overflow-auto py-1"
          >
            {options.length === 0 ? (
              <div className="px-3 py-2 text-sm text-[var(--color-muted)]">
                Sin opciones
              </div>
            ) : visible.length === 0 ? (
              <div className="px-3 py-2 text-sm text-[var(--color-muted)]">
                {m.catalog.facetSearchEmpty}
              </div>
            ) : (
              visible.map((o) => {
                const isOn = selectedSet.has(o.value);
                return (
                  <button
                    key={o.value}
                    type="button"
                    role="option"
                    aria-selected={isOn}
                    disabled={o.count === 0 && !isOn}
                    onClick={() => toggle(o.value)}
                    className={cn(
                      "flex w-full items-center gap-2.5 px-2.5 py-2 text-left text-sm",
                      isOn
                        ? "bg-[var(--color-primary)]/10 text-[var(--color-primary)]"
                        : "text-[var(--color-heading)] hover:bg-[var(--color-surface-2)]",
                      o.count === 0 && !isOn ? "opacity-40" : null,
                    )}
                  >
                    {iconsOn && (o.iconUrl || powertrainIcons) ? (
                      <FacetIcon
                        iconUrl={o.iconUrl}
                        powertrainValue={powertrainIcons ? o.value : undefined}
                        label={o.label}
                        size="lg"
                        variant={powertrainIcons ? "tile" : iconVariant}
                      />
                    ) : null}
                    <span className="min-w-0 flex-1 truncate font-medium">
                      {o.label}
                    </span>
                    {o.meta ? (
                      <span className="shrink-0 text-xs text-[var(--color-muted)]">
                        {o.meta}
                      </span>
                    ) : null}
                    <span className="shrink-0 tabular-nums text-xs opacity-60">
                      {o.count}
                    </span>
                  </button>
                );
              })
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}
