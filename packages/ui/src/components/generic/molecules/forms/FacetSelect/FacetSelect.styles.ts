import { Stack } from "../../../atoms/layout/Stack/Stack.js";
import { Text } from "../../../atoms/typography/Text/Text.js";
import { Select } from "../../../atoms/forms/Select/Select.js";
import type { SlotPropsOf } from "../../../../../types/slots.js";
import type { SlotStyleConfig } from "../../../../../types/useSlots.js";

export const facetSelectSlotComponents = {
  root: Stack,
  label: Text,
  select: Select,
} as const;

export type FacetSelectSlotMap = typeof facetSelectSlotComponents;

export const facetSelectSlotPropsDefaults = {
  root: {
    component: "label" as const,
    gap: "xs" as const,
    display: "inlineFlex" as const,
  },
  label: {
    component: "span" as const,
    variant: "overline" as const,
    weight: "medium" as const,
  },
  select: {
    size: "sm" as const,
    variant: "outlined" as const,
  },
} satisfies SlotPropsOf<FacetSelectSlotMap>;

export const facetSelectStyles = {
  slots: facetSelectSlotComponents,
  slotProps: facetSelectSlotPropsDefaults,
} as const satisfies SlotStyleConfig<FacetSelectSlotMap>;
