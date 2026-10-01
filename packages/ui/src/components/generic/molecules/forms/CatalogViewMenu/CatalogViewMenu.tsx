"use client";

import * as React from "react";
import { Box } from "../../../atoms/layout/Box/Box.js";
import { Text } from "../../../atoms/typography/Text/Text.js";
import { IconButton } from "../../../atoms/actions/IconButton/IconButton.js";
import { MenuSurface } from "../../../atoms/navigation/MenuSurface/MenuSurface.js";
import { MenuOption } from "../../../atoms/navigation/MenuOption/MenuOption.js";
import { GridIcon } from "../../../atoms/icons/GridIcon.js";
import { Grid2Icon } from "../../../atoms/icons/Grid2Icon.js";
import { Grid3Icon } from "../../../atoms/icons/Grid3Icon.js";
import { Grid4Icon } from "../../../atoms/icons/Grid4Icon.js";
import { ListIcon } from "../../../atoms/icons/ListIcon.js";
import { GroupFlatIcon } from "../../../atoms/icons/GroupFlatIcon.js";
import { GroupTypeIcon } from "../../../atoms/icons/GroupTypeIcon.js";
import type { CatalogViewIconId } from "../../../../../utils/catalog/viewOptions.js";
import type { CatalogBrowseViewConfig } from "../../layout/CatalogBrowseLayout/CatalogBrowseLayout.type.js";
import type { CatalogViewMenuProps } from "./CatalogViewMenu.type.js";

export type { CatalogViewMenuProps } from "./CatalogViewMenu.type.js";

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
          <MenuOption
            key={opt.value}
            selected={selectedOpt}
            density="option"
            onClick={() => onPick(opt.value)}
          >
            <Box
              shrink={0}
              display="inlineFlex"
              width="2xs"
              height="2xs"
              sx={{ opacity: selectedOpt ? "full" : "muted" }}
              aria-hidden
            >
              <ViewOptionIcon id={opt.icon} size={16} />
            </Box>
            <Box minWidthZero grow>
              <Text
                component="span"
                variant="label"
                weight="bold"
                tone="inherit"
                display="block"
              >
                {opt.label}
              </Text>
              {opt.description ? (
                <Text
                  component="span"
                  variant="meta"
                  tone="inherit"
                  display="block"
                  mt="xs"
                  opacity="muted"
                  textTransform="normalCase"
                >
                  {opt.description}
                </Text>
              ) : null}
            </Box>
            <Text
              component="span"
              variant="meta"
              shrink={0}
              sx={{ opacity: selectedOpt ? "full" : "none" }}
              aria-hidden
            >
              ✓
            </Text>
          </MenuOption>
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
        data-catalog-view-active={
          isCustom || secondaryCustom ? value : undefined
        }
        data-catalog-browse-view={value}
      >
        <ViewOptionIcon id={selected?.icon} />
        <Text
          component="span"
          variant="micro"
          truncate
          maxWidth="sm"
          visibleFrom="sm"
          sx={{ opacity: isCustom || secondaryCustom ? "full" : "muted" }}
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
          size="md"
        >
          {secondary && layoutSectionLabel ? (
            <Text
              component="div"
              variant="micro"
              px="md"
              py="sm"
              role="presentation"
              sx={{ opacity: "muted" }}
            >
              {layoutSectionLabel}
            </Text>
          ) : null}
          <OptionRows
            options={options}
            selected={value}
            onPick={pickPrimary}
          />
          {secondary ? (
            <>
              <Box
                my="xs"
                border="bDefault"
                role="presentation"
                aria-hidden
              />
              {secondary.sectionLabel ? (
                <Text
                  component="div"
                  variant="micro"
                  px="md"
                  py="sm"
                  role="presentation"
                  sx={{ opacity: "muted" }}
                >
                  {secondary.sectionLabel}
                </Text>
              ) : null}
              <OptionRows
                options={secondary.options}
                selected={secondary.value}
                onPick={pickSecondary}
              />
            </>
          ) : null}
        </MenuSurface>
      ) : null}
    </Box>
  );
}
