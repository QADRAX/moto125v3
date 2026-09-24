import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Image } from "../../../../generic/atoms/media/Image/Image.js";
import { Heading } from "../../../../generic/atoms/typography/Heading/Heading.js";
import { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import { Anchor } from "../../../../generic/atoms/actions/Anchor/Anchor.js";
import type { SlotPropsOf } from "../../../../../types/slots.js";
import type { SlotStyleConfig } from "../../../../../types/useSlots.js";

export const motoPageHeaderSlotComponents = {
  root: Box,
  title: Heading,
  companyRow: Box,
  companyLogoLink: Anchor,
  companyLogo: Image,
  companyLink: Anchor,
  heroImage: Image,
  description: Text,
} as const;

export type MotoPageHeaderSlotMap = typeof motoPageHeaderSlotComponents;

export const motoPageHeaderSlotPropsDefaults = {
  root: { component: "header" as const, sx: { mb: "lg" } },
  title: {
    level: 1,
    sx: {
      m: "none",
      fontSize: "3xl",
      fontWeight: "semibold",
      leading: "tight",
    },
  },
  companyRow: {
    sx: { mt: "sm", display: "flex", alignItems: "center", gap: "sm" },
  },
  companyLogoLink: { sx: { shrink: 0 } },
  companyLogo: { fit: "contain" as const, sx: { height: "xs", width: "auto" } },
  companyLink: {
    sx: { fontSize: "sm", opacity: "muted", underline: true },
  },
  heroImage: {
    fit: "cover" as const,
    fullWidth: true,
    sx: { mt: "md", width: "full", objectFit: "cover" },
  },
  description: { component: "p" as const, sx: { mt: "md", leading: "relaxed" } },
} satisfies SlotPropsOf<MotoPageHeaderSlotMap>;

export const motoPageHeaderStyles = {
  slots: motoPageHeaderSlotComponents,
  slotProps: motoPageHeaderSlotPropsDefaults,
} as const satisfies SlotStyleConfig<MotoPageHeaderSlotMap>;
