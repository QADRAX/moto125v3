import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Anchor } from "../../../../generic/atoms/actions/Anchor/Anchor.js";
import { Image } from "../../../../generic/atoms/media/Image/Image.js";
import { Heading } from "../../../../generic/atoms/typography/Heading/Heading.js";
import { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import type { SlotPropsOf } from "../../../../../types/slots.js";
import type { SlotStyleConfig } from "../../../../../types/useSlots.js";

export const taxonomyCardSlotComponents = {
  root: Anchor,
  media: Box,
  badge: Box,
  image: Image,
  body: Box,
  title: Heading,
  subtitle: Text,
} as const;

export type TaxonomyCardSlotMap = typeof taxonomyCardSlotComponents;

export const taxonomyCardSlotPropsDefaults = {
  root: {
    sx: {
      display: "block",
      width: "full",
      position: "relative",
      overflow: "hidden",
      rounded: "xl",
      shadow: "sm",
      group: true,
      hoverScale: "subtle",
      focusRing: "primary",
    },
  },
  media: {
    sx: {
      position: "relative",
      width: "full",
      aspectRatio: "wide",
      bg: "placeholder",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    },
  },
  badge: {
    component: "span" as const,
    sx: {
      position: "absolute",
      top: "sm",
      left: "0",
      rounded: "full",
      bg: "overlay",
      color: "white",
      px: "sm",
      py: "xs",
      fontSize: "xs",
      fontWeight: "medium",
      select: "none",
    },
    style: { left: 12, top: 12 },
  },
  image: {
    loading: "lazy" as const,
    fit: "contain" as const,
    sx: {
      width: "auto",
      maxHeight: "md",
      dropShadow: true,
      hoverScale: "subtle",
      transition: "transform",
    },
  },
  body: {
    sx: { p: "md" },
  },
  title: {
    level: 2,
    sx: {
      m: "none",
      fontSize: "lg",
      fontWeight: "semibold",
      tracking: "normal",
    },
  },
  subtitle: {
    component: "p" as const,
    sx: { mt: "xs", mb: "none", fontSize: "sm", opacity: "muted" },
  },
} satisfies SlotPropsOf<TaxonomyCardSlotMap>;

export const taxonomyCardStyles = {
  slots: taxonomyCardSlotComponents,
  slotProps: taxonomyCardSlotPropsDefaults,
} as const satisfies SlotStyleConfig<TaxonomyCardSlotMap>;
