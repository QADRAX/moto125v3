import { Box } from "../../../atoms/layout/Box/Box.js";
import { Stack } from "../../../atoms/layout/Stack/Stack.js";
import { Heading } from "../../../atoms/typography/Heading/Heading.js";
import { Text } from "../../../atoms/typography/Text/Text.js";
import { Anchor } from "../../../atoms/actions/Anchor/Anchor.js";
import type { SlotPropsOf } from "../../../../../types/slots.js";
import type { SlotStyleConfig } from "../../../../../types/useSlots.js";

export const groupLabelSlotComponents = {
  root: Stack,
  titleWrap: Stack,
  title: Heading,
  titleLink: Anchor,
  count: Text,
  action: Box,
} as const;

export type GroupLabelSlotMap = typeof groupLabelSlotComponents;

export const groupLabelSlotPropsDefaults = {
  root: {
    direction: "row" as const,
    align: "center" as const,
    justify: "between" as const,
    gap: "sm" as const,
    width: "full" as const,
    minWidthZero: true,
  },
  titleWrap: {
    direction: "row" as const,
    align: "center" as const,
    gap: "xs" as const,
    grow: true,
    minWidthZero: true,
  },
  title: {
    level: 3 as const,
    appearance: "listTitle" as const,
    truncate: true,
    minWidthZero: true,
    mb: "none" as const,
  },
  titleLink: {
    underline: "hover" as const,
    variant: "inherit" as const,
  },
  count: {
    component: "span" as const,
    variant: "listMeta" as const,
    shrink: 0 as const,
    mb: "none" as const,
  },
  action: {
    shrink: 0 as const,
    display: "inlineFlex" as const,
    align: "center" as const,
  },
} satisfies SlotPropsOf<GroupLabelSlotMap>;

export const groupLabelStyles = {
  slots: groupLabelSlotComponents,
  slotProps: groupLabelSlotPropsDefaults,
} as const satisfies SlotStyleConfig<GroupLabelSlotMap>;
