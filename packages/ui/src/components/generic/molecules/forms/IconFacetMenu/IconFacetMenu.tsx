"use client";

import * as React from "react";
import { formatMessage } from "../../../../../messages/merge.js";
import { normalizeSearchText } from "../../../../../utils/catalog/normalize.js";
import { Box } from "../../../atoms/layout/Box/Box.js";
import { Text } from "../../../atoms/typography/Text/Text.js";
import { TextField } from "../../../atoms/forms/TextField/TextField.js";
import { ChevronDownIcon } from "../../../atoms/icons/ChevronDownIcon.js";
import { MenuSurface } from "../../../atoms/navigation/MenuSurface/MenuSurface.js";
import { MenuTrigger } from "../../../atoms/navigation/MenuTrigger/MenuTrigger.js";
import { MenuOption } from "../../../atoms/navigation/MenuOption/MenuOption.js";
import { FacetIcon } from "../../../atoms/media/FacetIcon/FacetIcon.js";
import type { IconFacetMenuProps } from "./IconFacetMenu.type.js";

export type { IconFacetMenuProps } from "./IconFacetMenu.type.js";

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
  searchPlaceholder = "Search…",
  openFacetAria = "Open {label}",
  selectedCountLabel = "{count} selected",
  searchEmptyLabel = "No matches",
}: IconFacetMenuProps) {
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const rootRef = React.useRef<HTMLDivElement>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);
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
  const visible =
    !searchable || !needle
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

  const triggerLayout = fullWidth ? "full" : iconOnly ? "icon" : "labeled";

  return (
    <Box
      ref={rootRef}
      position="relative"
      shrink={0}
      width={fullWidth ? "full" : undefined}
    >
      <MenuTrigger
        active={count > 0}
        layout={triggerLayout}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={formatMessage(openFacetAria, { label })}
        title={label}
        onClick={() => setOpen((v) => !v)}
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
          <Text component="span" variant="micro" opacity="muted">
            {label.slice(0, 2)}
          </Text>
        ) : null}
        {!iconOnly || fullWidth ? (
          <Text
            component="span"
            variant="caption"
            tone="inherit"
            truncate
            grow
            minWidthZero
            textAlign="left"
          >
            {fullWidth
              ? count > 1
                ? formatMessage(selectedCountLabel, { count })
                : count > 0 && preview
                  ? preview.label
                  : "—"
              : label}
          </Text>
        ) : null}
        {count > 0 && !fullWidth ? (
          <Text component="span" variant="micro" opacity="muted">
            {count}
          </Text>
        ) : null}
        {!iconOnly || fullWidth ? (
          <Box shrink={0} display="inlineFlex" sx={{ opacity: "muted" }}>
            <ChevronDownIcon size={12} />
          </Box>
        ) : null}
      </MenuTrigger>

      {open ? (
        <MenuSurface
          placement={placement}
          align={fullWidth ? "stretch" : "left"}
          size={
            fullWidth
              ? "full"
              : searchable
                ? "facetSearch"
                : "facet"
          }
          role={searchable ? "presentation" : "listbox"}
          aria-label={label}
          aria-multiselectable={!single}
        >
          {searchable ? (
            <Box
              position="sticky"
              top="0"
              shrink={0}
              border="bDefault"
              bg="surface"
              p="xs"
            >
              <TextField
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={searchPlaceholder}
                aria-label={searchPlaceholder}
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
            </Box>
          ) : null}

          <Box
            overflow="auto"
            grow
            minWidthZero
            py="xs"
            role="listbox"
            aria-multiselectable={!single}
            aria-label={label}
          >
            {options.length === 0 ? (
              <Text component="div" variant="caption" px="md" py="sm">
                Sin opciones
              </Text>
            ) : visible.length === 0 ? (
              <Text component="div" variant="caption" px="md" py="sm">
                {searchEmptyLabel}
              </Text>
            ) : (
              visible.map((o) => {
                const isOn = selectedSet.has(o.value);
                return (
                  <MenuOption
                    key={o.value}
                    selected={isOn}
                    disabled={o.count === 0 && !isOn}
                    onClick={() => toggle(o.value)}
                  >
                    {iconsOn && (o.iconUrl || powertrainIcons) ? (
                      <FacetIcon
                        iconUrl={o.iconUrl}
                        powertrainValue={
                          powertrainIcons ? o.value : undefined
                        }
                        label={o.label}
                        size="lg"
                        variant={powertrainIcons ? "tile" : iconVariant}
                      />
                    ) : null}
                    <Text
                      component="span"
                      variant="caption"
                      weight="medium"
                      truncate
                      grow
                      minWidthZero
                      tone="inherit"
                    >
                      {o.label}
                    </Text>
                    {o.meta ? (
                      <Text
                        component="span"
                        variant="meta"
                        shrink={0}
                        tone="muted"
                      >
                        {o.meta}
                      </Text>
                    ) : null}
                    <Text
                      component="span"
                      variant="meta"
                      shrink={0}
                      opacity="muted"
                    >
                      {o.count}
                    </Text>
                  </MenuOption>
                );
              })
            )}
          </Box>
        </MenuSurface>
      ) : null}
    </Box>
  );
}
