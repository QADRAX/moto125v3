import { Box } from "../../../atoms/layout/Box/Box.js";
import { Text } from "../../../atoms/typography/Text/Text.js";
import { Switch } from "../../../atoms/forms/Switch/Switch.js";
import type { SlotPropsOf } from "../../../../../types/slots.js";
import type { SlotStyleConfig } from "../../../../../types/useSlots.js";

export const activeFilterToggleSlotComponents = {
  root: Box,
  switch: Switch,
  label: Text,
} as const;

export type ActiveFilterToggleSlotMap = typeof activeFilterToggleSlotComponents;

export const activeFilterToggleSlotPropsDefaults = {
  root: {
    component: "label" as const,
    sx: {
      display: "inlineFlex",
      alignItems: "center",
      gap: "sm",
      cursor: "pointer",
      select: "none",
    },
  },
  label: {
    component: "span" as const,
    variant: "caption" as const,
  },
} satisfies SlotPropsOf<ActiveFilterToggleSlotMap>;

export const activeFilterToggleStyles = {
  slots: activeFilterToggleSlotComponents,
  slotProps: activeFilterToggleSlotPropsDefaults,
} as const satisfies SlotStyleConfig<ActiveFilterToggleSlotMap>;
