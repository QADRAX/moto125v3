import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import { SectionHeader } from "../../../../generic/molecules/content/SectionHeader/SectionHeader.js";
import type { SlotPropsOf } from "../../../../../types/slots.js";
import type { SlotStyleConfig } from "../../../../../types/useSlots.js";

export const motoFichaTecnicaBlockSlotComponents = {
  root: Box,
  header: SectionHeader,
  emptyText: Text,
} as const;

export type MotoFichaTecnicaBlockSlotMap =
  typeof motoFichaTecnicaBlockSlotComponents;

export const motoFichaTecnicaBlockSlotPropsDefaults = {
  root: { component: "section" as const, sx: { mt: "xl" } },
  emptyText: {
    component: "p" as const,
    sx: {
      mt: "sm",
      textAlign: "center",
      fontSize: "sm",
      italic: true,
      color: "muted",
    },
  },
} satisfies SlotPropsOf<MotoFichaTecnicaBlockSlotMap>;

export const motoFichaTecnicaBlockStyles = {
  slots: motoFichaTecnicaBlockSlotComponents,
  slotProps: motoFichaTecnicaBlockSlotPropsDefaults,
} as const satisfies SlotStyleConfig<MotoFichaTecnicaBlockSlotMap>;
