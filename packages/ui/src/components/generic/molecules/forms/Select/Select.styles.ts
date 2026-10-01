import { Box } from "../../../atoms/layout/Box/Box.js";
import { Text } from "../../../atoms/typography/Text/Text.js";
import { TextField } from "../../../atoms/forms/TextField/TextField.js";
import { MenuSurface } from "../../../atoms/navigation/MenuSurface/MenuSurface.js";
import { MenuTrigger } from "../../../atoms/navigation/MenuTrigger/MenuTrigger.js";
import { MenuOption } from "../../../atoms/navigation/MenuOption/MenuOption.js";
import type { SlotPropsOf } from "../../../../../types/slots.js";
import type { SlotStyleConfig } from "../../../../../types/useSlots.js";

export const selectSlotComponents = {
  root: Box,
  trigger: MenuTrigger,
  triggerStart: Box,
  triggerLabel: Text,
  triggerCount: Text,
  triggerChevron: Box,
  surface: MenuSurface,
  search: Box,
  searchField: TextField,
  list: Box,
  option: MenuOption,
  optionStart: Box,
  optionLabel: Text,
  optionDescription: Text,
  optionMeta: Text,
  optionEnd: Box,
  empty: Text,
} as const;

export type SelectSlotMap = typeof selectSlotComponents;

export const selectSlotPropsDefaults = {
  root: {
    position: "relative" as const,
    shrink: 0 as const,
  },
  trigger: {
    "aria-haspopup": "listbox" as const,
  },
  triggerStart: {
    component: "span" as const,
    display: "inlineFlex" as const,
    shrink: 0 as const,
  },
  triggerLabel: {
    component: "span" as const,
    variant: "micro" as const,
    tone: "inherit" as const,
    truncate: true,
    grow: true,
    minWidthZero: true,
    textAlign: "left" as const,
  },
  triggerCount: {
    component: "span" as const,
    variant: "micro" as const,
    opacity: "muted" as const,
  },
  triggerChevron: {
    shrink: 0 as const,
    display: "inlineFlex" as const,
    sx: { opacity: "muted" },
  },
  search: {
    position: "sticky" as const,
    top: "0" as const,
    shrink: 0 as const,
    border: "bDefault" as const,
    bg: "surface" as const,
    p: "xs" as const,
  },
  searchField: {
    type: "search" as const,
    density: "compact" as const,
    width: "full" as const,
  },
  list: {
    overflow: "auto" as const,
    grow: true,
    minWidthZero: true,
    py: "xs" as const,
    role: "listbox" as const,
    sx: { minHeight: "none" },
  },
  optionStart: {
    component: "span" as const,
    display: "inlineFlex" as const,
    shrink: 0 as const,
  },
  optionLabel: {
    component: "span" as const,
    variant: "caption" as const,
    weight: "medium" as const,
    truncate: true,
    grow: true,
    minWidthZero: true,
    tone: "inherit" as const,
  },
  optionDescription: {
    component: "span" as const,
    variant: "meta" as const,
    tone: "inherit" as const,
    display: "block" as const,
    opacity: "muted" as const,
  },
  optionMeta: {
    component: "span" as const,
    variant: "meta" as const,
    shrink: 0 as const,
    tone: "muted" as const,
  },
  optionEnd: {
    component: "span" as const,
    display: "inlineFlex" as const,
    shrink: 0 as const,
  },
  empty: {
    component: "div" as const,
    variant: "caption" as const,
    px: "md" as const,
    py: "sm" as const,
  },
} satisfies SlotPropsOf<SelectSlotMap>;

export const selectStyles = {
  slots: selectSlotComponents,
  slotProps: selectSlotPropsDefaults,
} as const satisfies SlotStyleConfig<SelectSlotMap>;
