import { Box } from "../../../atoms/layout/Box/Box.js";
import { Stack } from "../../../atoms/layout/Stack/Stack.js";
import { Text } from "../../../atoms/typography/Text/Text.js";
import { TextField } from "../../../atoms/forms/TextField/TextField.js";
import { MenuItem } from "../../../atoms/navigation/MenuItem/MenuItem.js";
import { MenuOption } from "../../../atoms/navigation/MenuOption/MenuOption.js";
import { MenuSurface } from "../../../atoms/navigation/MenuSurface/MenuSurface.js";
import type { SlotPropsOf } from "../../../../../types/slots.js";
import type { SlotStyleConfig } from "../../../../../types/useSlots.js";

export const menuSubmenuSlotComponents = {
  root: Box,
  trigger: MenuItem,
  triggerLabel: Text,
  triggerCount: Text,
  triggerChevron: Box,
  panel: MenuSurface,
  back: MenuItem,
  backLabel: Text,
  search: Box,
  searchField: TextField,
  list: Box,
  option: MenuOption,
  optionCheck: Box,
  optionIcon: Box,
  optionLabel: Text,
  optionDescription: Text,
  optionMeta: Text,
  optionEnd: Box,
  empty: Text,
} as const;

export type MenuSubmenuSlotMap = typeof menuSubmenuSlotComponents;

export const menuSubmenuSlotPropsDefaults = {
  root: {
    position: "relative" as const,
    width: "full" as const,
  },
  trigger: {
    component: "button" as const,
    type: "button" as const,
    role: "menuitem" as const,
    density: "compact" as const,
    "aria-haspopup": "menu" as const,
  },
  triggerLabel: {
    component: "span" as const,
    variant: "label" as const,
    weight: "medium" as const,
    truncate: true,
    grow: true,
    minWidthZero: true,
    tone: "inherit" as const,
    mb: "none" as const,
  },
  triggerCount: {
    component: "span" as const,
    variant: "meta" as const,
    shrink: 0 as const,
    opacity: "muted" as const,
    mb: "none" as const,
  },
  triggerChevron: {
    shrink: 0 as const,
    display: "inlineFlex" as const,
    sx: { opacity: "muted" },
  },
  panel: {
    role: "menu" as const,
  },
  back: {
    component: "button" as const,
    type: "button" as const,
    role: "menuitem" as const,
    density: "compact" as const,
  },
  backLabel: {
    component: "span" as const,
    variant: "label" as const,
    weight: "medium" as const,
    truncate: true,
    grow: true,
    minWidthZero: true,
    tone: "inherit" as const,
    mb: "none" as const,
  },
  search: {
    position: "sticky" as const,
    top: "0" as const,
    shrink: 0 as const,
    border: "bDefault" as const,
    bg: "surface" as const,
    px: "none" as const,
    py: "none" as const,
  },
  searchField: {
    type: "search" as const,
    density: "menu" as const,
    width: "full" as const,
  },
  list: {
    overflow: "auto" as const,
    grow: true,
    minWidthZero: true,
    py: "none" as const,
    role: "listbox" as const,
    "data-menu-scroll": true,
    sx: { minHeight: "none" },
    style: { maxHeight: "min(14rem, calc(100vh - 5rem))" },
  },
  optionCheck: {
    component: "span" as const,
    display: "inlineFlex" as const,
    shrink: 0 as const,
    align: "center" as const,
    justify: "center" as const,
    style: { width: 12 },
  },
  optionIcon: {
    component: "span" as const,
    display: "inlineFlex" as const,
    shrink: 0 as const,
    align: "center" as const,
    style: { width: 20 },
  },
  optionLabel: {
    component: "span" as const,
    variant: "label" as const,
    weight: "medium" as const,
    truncate: true,
    grow: true,
    minWidthZero: true,
    tone: "heading" as const,
    mb: "none" as const,
  },
  optionDescription: {
    component: "span" as const,
    variant: "meta" as const,
    tone: "muted" as const,
    display: "block" as const,
    mb: "none" as const,
  },
  optionMeta: {
    component: "span" as const,
    variant: "meta" as const,
    shrink: 0 as const,
    tone: "muted" as const,
    mb: "none" as const,
  },
  optionEnd: {
    component: "span" as const,
    display: "inlineFlex" as const,
    shrink: 0 as const,
  },
  empty: {
    component: "div" as const,
    variant: "label" as const,
    weight: "medium" as const,
    px: "md" as const,
    py: "sm" as const,
    mb: "none" as const,
  },
} satisfies SlotPropsOf<MenuSubmenuSlotMap>;

export const menuSubmenuStyles = {
  slots: menuSubmenuSlotComponents,
  slotProps: menuSubmenuSlotPropsDefaults,
} as const satisfies SlotStyleConfig<MenuSubmenuSlotMap>;
