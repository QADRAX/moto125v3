"use client";

import * as React from "react";
import { cn } from "../../../../../utils/cn.js";
import { IconButton } from "../../../atoms/actions/IconButton/IconButton.js";
import { GridIcon } from "../../../atoms/icons/GridIcon.js";
import { Grid2Icon } from "../../../atoms/icons/Grid2Icon.js";
import { Grid3Icon } from "../../../atoms/icons/Grid3Icon.js";
import { Grid4Icon } from "../../../atoms/icons/Grid4Icon.js";
import { ListIcon } from "../../../atoms/icons/ListIcon.js";
import { GroupFlatIcon } from "../../../atoms/icons/GroupFlatIcon.js";
import { GroupTypeIcon } from "../../../atoms/icons/GroupTypeIcon.js";
import type { CatalogViewIconId } from "../../../../../utils/catalog/viewOptions.js";
import type { CatalogBrowseViewConfig } from "../../layout/CatalogBrowseLayout/CatalogBrowseLayout.type.js";

type CatalogViewMenuProps = CatalogBrowseViewConfig & {
  label: string;
  layoutSectionLabel?: string;
  className?: string;
  menuPlacement?: "up" | "down";
};

const DOCK_ICON_SIZE = 18;

function ViewOptionIcon({
  id,
  size = DOCK_ICON_SIZE,
}: {
  id?: CatalogViewIconId;
  size?: number;
}) {
  switch (id) {
    case "list":
      return <ListIcon size={size} />;
    case "grid-2":
      return <Grid2Icon size={size} />;
    case "grid-3":
      return <Grid3Icon size={size} />;
    case "grid-4":
      return <Grid4Icon size={size} />;
    case "group-flat":
      return <GroupFlatIcon size={size} />;
    case "group-type":
      return <GroupTypeIcon size={size} />;
    default:
      return <GridIcon size={size} />;
  }
}

function OptionRows({
  options,
  selected,
  onPick,
}: {
  options: CatalogBrowseViewConfig["options"];
  selected: string;
  onPick: (value: string) => void;
}) {
  return (
    <>
      {options.map((opt) => {
        const selectedOpt = opt.value === selected;
        return (
          <button
            key={opt.value}
            type="button"
            role="option"
            aria-selected={selectedOpt}
            className={cn(
              "flex w-full items-start gap-2 px-3 py-2 text-left",
              selectedOpt
                ? "bg-[var(--color-primary)]/10 text-[var(--color-primary)]"
                : "text-[var(--color-heading)] hover:bg-[var(--color-surface-2)]",
            )}
            onClick={() => onPick(opt.value)}
          >
            <span
              className={cn(
                "mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center",
                selectedOpt ? "opacity-100" : "opacity-50",
              )}
              aria-hidden
            >
              <ViewOptionIcon id={opt.icon} size={16} />
            </span>
            <span className="min-w-0 flex-1">
              <span
                className={cn(
                  "block font-heading text-sm uppercase tracking-[var(--tracking-wide-1)]",
                  selectedOpt ? "font-bold" : "font-bold",
                )}
              >
                {opt.label}
              </span>
              {opt.description ? (
                <span className="mt-0.5 block text-[11px] font-normal normal-case tracking-normal opacity-70">
                  {opt.description}
                </span>
              ) : null}
            </span>
            <span
              className={cn(
                "mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center text-[11px]",
                selectedOpt ? "opacity-100" : "opacity-0",
              )}
              aria-hidden
            >
              ✓
            </span>
          </button>
        );
      })}
    </>
  );
}

/** Icon + current-layout label for catalog browse chrome. */
export function CatalogViewMenu({
  label,
  value,
  options,
  onChange,
  defaultValue,
  secondary,
  layoutSectionLabel,
  className,
  menuPlacement = "up",
}: CatalogViewMenuProps) {
  const [open, setOpen] = React.useState(false);
  const rootRef = React.useRef<HTMLDivElement>(null);
  const fallbackDefault = defaultValue ?? options[0]?.value;
  const selected =
    options.find((opt) => opt.value === value) ??
    options.find((opt) => opt.value === fallbackDefault) ??
    options[0];
  const selectedLabel = selected?.label ?? label;
  const isCustom = Boolean(
    value && fallbackDefault != null && value !== fallbackDefault,
  );
  const secondaryDefault =
    secondary?.defaultValue ?? secondary?.options[0]?.value;
  const secondaryCustom = Boolean(
    secondary &&
      secondary.value &&
      secondaryDefault != null &&
      secondary.value !== secondaryDefault,
  );
  const active = open || isCustom || secondaryCustom;
  const triggerLabel = `${label}: ${selectedLabel}`;

  React.useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const pickPrimary = (next: string) => {
    onChange(next);
    if (!secondary) setOpen(false);
  };

  const pickSecondary = (next: string) => {
    secondary?.onChange(next);
  };

  return (
    <div ref={rootRef} className={cn("relative", className)}>
      <IconButton
        type="button"
        variant="ghost"
        size="comfortable"
        aria-label={triggerLabel}
        title={triggerLabel}
        aria-expanded={open}
        aria-haspopup="listbox"
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "gap-1.5 overflow-visible",
          active && "text-[var(--color-primary)]",
        )}
        data-catalog-view-active={
          isCustom || secondaryCustom ? value : undefined
        }
        data-catalog-browse-view={value}
      >
        <ViewOptionIcon id={selected?.icon} />
        <span
          className={cn(
            "hidden max-w-[7.5rem] truncate font-heading text-[10px] font-bold uppercase tracking-[var(--tracking-wide-1)] sm:inline",
            !isCustom && !secondaryCustom && "opacity-70",
          )}
        >
          {selectedLabel}
        </span>
      </IconButton>
      {open ? (
        <div
          role="listbox"
          aria-label={label}
          className={cn(
            "absolute right-0 z-[60] max-h-80 min-w-[16rem] overflow-auto rounded-none border border-[var(--color-border)] bg-[var(--color-surface)] py-1 shadow-md",
            menuPlacement === "up" ? "bottom-full mb-1" : "top-full mt-1",
          )}
        >
          {secondary && layoutSectionLabel ? (
            <div
              className="px-3 py-1.5 font-heading text-[10px] font-bold uppercase tracking-[var(--tracking-wide-1)] opacity-50"
              role="presentation"
            >
              {layoutSectionLabel}
            </div>
          ) : null}
          <OptionRows
            options={options}
            selected={value}
            onPick={pickPrimary}
          />
          {secondary ? (
            <>
              <div
                className="my-1 border-t border-[var(--color-border)]"
                role="presentation"
              />
              {secondary.sectionLabel ? (
                <div
                  className="px-3 py-1.5 font-heading text-[10px] font-bold uppercase tracking-[var(--tracking-wide-1)] opacity-50"
                  role="presentation"
                >
                  {secondary.sectionLabel}
                </div>
              ) : null}
              <OptionRows
                options={secondary.options}
                selected={secondary.value}
                onPick={pickSecondary}
              />
            </>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
