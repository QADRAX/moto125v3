"use client";

import * as React from "react";
import { Box } from "../../../atoms/layout/Box/Box.js";
import { Text } from "../../../atoms/typography/Text/Text.js";
import { IconButton } from "../../../atoms/actions/IconButton/IconButton.js";
import { MenuSurface } from "../../../atoms/navigation/MenuSurface/MenuSurface.js";
import { MenuOption } from "../../../atoms/navigation/MenuOption/MenuOption.js";
import { SortIcon } from "../../../atoms/icons/SortIcon.js";
import type { CatalogBrowseSortConfig } from "../../layout/CatalogBrowseLayout/CatalogBrowseLayout.type.js";

type CatalogSortMenuProps = CatalogBrowseSortConfig & {
  label: string;
  /** `up` opens above the trigger (bottom dock); `down` opens below (top strip). */
  menuPlacement?: "up" | "down";
};

const DOCK_ICON_SIZE = 18;

function optionDirection(
  value: string | undefined,
): "asc" | "desc" | "neutral" {
  if (!value) return "neutral";
  if (value.endsWith("-asc") || value === "name" || value === "title") {
    return "asc";
  }
  if (value.endsWith("-desc")) return "desc";
  return "neutral";
}

/** Icon + current-order label for catalog browse chrome. */
export function CatalogSortMenu({
  label,
  value,
  options,
  onChange,
  defaultValue,
  menuPlacement = "up",
}: CatalogSortMenuProps) {
  const [open, setOpen] = React.useState(false);
  const rootRef = React.useRef<HTMLDivElement>(null);
  const fallbackDefault = defaultValue ?? options[0]?.value;
  const selected =
    options.find((opt) => opt.value === value) ??
    options.find((opt) => opt.value === fallbackDefault) ??
    options[0];
  const selectedLabel = selected?.label ?? label;
  const direction =
    selected?.direction ?? optionDirection(selected?.value ?? value);
  const isCustom = Boolean(
    value && fallbackDefault != null && value !== fallbackDefault,
  );
  const active = open || isCustom;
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

  return (
    <Box ref={rootRef} position="relative">
      <IconButton
        type="button"
        variant="ghost"
        size="comfortable"
        active={active}
        aria-label={triggerLabel}
        title={triggerLabel}
        aria-expanded={open}
        aria-haspopup="listbox"
        onClick={() => setOpen((v) => !v)}
        data-catalog-sort-active={isCustom ? value : undefined}
      >
        <SortIcon size={DOCK_ICON_SIZE} direction={direction} />
        <Text
          component="span"
          variant="micro"
          truncate
          maxWidth="sm"
          display="none"
          visibleFrom="sm"
          sx={{ opacity: isCustom ? "full" : "muted" }}
        >
          {selectedLabel}
        </Text>
      </IconButton>
      {open ? (
        <MenuSurface
          role="listbox"
          aria-label={label}
          placement={menuPlacement === "up" ? "top" : "bottom"}
          align="right"
          size="sm"
        >
          {options.map((opt) => {
            const selectedOpt = opt.value === value;
            const dir = opt.direction ?? optionDirection(opt.value);
            return (
              <MenuOption
                key={opt.value}
                selected={selectedOpt}
                density="compact"
                onClick={() => {
                  onChange(opt.value);
                  setOpen(false);
                }}
              >
                <Text
                  component="span"
                  variant="meta"
                  shrink={0}
                  sx={{ opacity: selectedOpt ? "full" : "none" }}
                  aria-hidden
                >
                  ✓
                </Text>
                <Text
                  component="span"
                  variant="label"
                  weight="bold"
                  truncate
                  grow
                  minWidthZero
                  tone="inherit"
                >
                  {opt.label}
                </Text>
                {dir !== "neutral" ? (
                  <Text
                    component="span"
                    variant="meta"
                    shrink={0}
                    sx={{ opacity: "muted" }}
                    aria-hidden
                  >
                    {dir === "asc" ? "↑" : "↓"}
                  </Text>
                ) : null}
              </MenuOption>
            );
          })}
        </MenuSurface>
      ) : null}
    </Box>
  );
}
