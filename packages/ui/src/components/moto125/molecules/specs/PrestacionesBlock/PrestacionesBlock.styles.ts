import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import { SectionHeader } from "../../../../generic/molecules/content/SectionHeader/SectionHeader.js";
import type { SlotPropsOf } from "../../../../../types/slots.js";
import type { SlotStyleConfig } from "../../../../../types/useSlots.js";

export const prestacionesBlockSlotComponents = {
  root: Box,
  header: SectionHeader,
  disclaimer: Text,
  mobileList: Box,
  desktopTable: Box,
} as const;

export type PrestacionesBlockSlotMap = typeof prestacionesBlockSlotComponents;

export const prestacionesBlockSlotPropsDefaults = {
  root: { component: "section" as const, sx: { mt: "lg" } },
  disclaimer: {
    variant: "caption" as const,
    sx: { my: "sm", italic: true, color: "muted" },
  },
  mobileList: {
    component: "ul" as const,
    role: "list",
    sx: {
      display: "grid",
      gap: "sm",
      gridAutoFill: "sm",
      m: "none",
      p: "none",
      listStyle: "none",
    },
  },
  desktopTable: {
    component: "table" as const,
    sx: {
      width: "full",
      textAlign: "center",
      borderCollapse: "separate",
      borderSpacing: "none",
      overflow: "hidden",
      shadow: "sm",
    },
  },
} satisfies SlotPropsOf<PrestacionesBlockSlotMap>;

export const prestacionesBlockStyles = {
  slots: prestacionesBlockSlotComponents,
  slotProps: prestacionesBlockSlotPropsDefaults,
} as const satisfies SlotStyleConfig<PrestacionesBlockSlotMap>;
