import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Image } from "../../../../generic/atoms/media/Image/Image.js";
import { Heading } from "../../../../generic/atoms/typography/Heading/Heading.js";
import { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import { Anchor } from "../../../../generic/atoms/actions/Anchor/Anchor.js";
import type { SlotPropsOf } from "../../../../../types/slots.js";
import type { SlotStyleConfig } from "../../../../../types/useSlots.js";

export const sectionTypeHeaderSlotComponents = {
  root: Box,
  iconWrap: Box,
  icon: Image,
  content: Box,
  title: Heading,
  count: Text,
  link: Anchor,
} as const;

export type SectionTypeHeaderSlotMap = typeof sectionTypeHeaderSlotComponents;

export const sectionTypeHeaderSlotPropsDefaults = {
  root: {
    sx: { mb: "md", display: "flex", alignItems: "center", gap: "md" },
  },
  iconWrap: {
    "aria-hidden": true,
    sx: {
      position: "relative",
      display: "flex",
      width: "xs",
      height: "lg",
      shrink: 0,
      rounded: "full",
      bg: "surface",
      border: "default",
      shadow: "sm",
      alignItems: "center",
      justifyContent: "center",
    },
  },
  icon: {
    alt: "",
    fit: "contain" as const,
    sx: { maxHeight: "sm" },
    style: { maxHeight: 36, maxWidth: 36 },
  },
  content: {
    sx: { minWidth: 0 },
  },
  title: {
    level: 3,
    sx: {
      m: "none",
      fontSize: "xl",
      fontWeight: "semibold",
      leading: "tight",
    },
  },
  count: {
    component: "span" as const,
    sx: {
      ml: "sm",
      fontSize: "sm",
      fontWeight: "normal",
      opacity: "muted",
    },
  },
  link: {
    sx: {
      mt: "xs",
      display: "inlineBlock",
      fontSize: "xs",
      textTransform: "uppercase",
      tracking: "wide",
      color: "muted",
      transition: "colors",
    },
  },
} satisfies SlotPropsOf<SectionTypeHeaderSlotMap>;

export const sectionTypeHeaderStyles = {
  slots: sectionTypeHeaderSlotComponents,
  slotProps: sectionTypeHeaderSlotPropsDefaults,
} as const satisfies SlotStyleConfig<SectionTypeHeaderSlotMap>;
