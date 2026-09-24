import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Anchor } from "../../../../generic/atoms/actions/Anchor/Anchor.js";
import { Image } from "../../../../generic/atoms/media/Image/Image.js";
import { Heading } from "../../../../generic/atoms/typography/Heading/Heading.js";
import { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import { Badge } from "../../../../generic/atoms/feedback/Badge/Badge.js";
import type { SlotPropsOf } from "../../../../../types/slots.js";
import type { SlotStyleConfig } from "../../../../../types/useSlots.js";

export const relatedArticleRowSlotComponents = {
  root: Anchor,
  mediaWrap: Box,
  media: Image,
  content: Box,
  title: Heading,
  badge: Badge,
  date: Text,
} as const;

export type RelatedArticleRowSlotMap = typeof relatedArticleRowSlotComponents;

export const relatedArticleRowSlotPropsDefaults = {
  root: {
    sx: {
      display: "block",
      group: true,
      hoverBg: "subtle",
      transition: "colors",
    },
  },
  mediaWrap: { sx: { shrink: 0, position: "relative" } },
  media: {
    loading: "lazy" as const,
    fit: "cover" as const,
    sx: { width: "lg", height: "xl" },
  },
  content: {
    sx: {
      minWidth: 0,
      flex: 1,
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
    },
  },
  title: {
    level: 3,
    sx: {
      m: "none",
      fontSize: "base",
      fontWeight: "semibold",
      leading: "tight",
      lineClamp: 2,
    },
  },
  badge: {
    sx: {
      display: "inlineBlock",
      fontSize: "xs",
      fontWeight: "bold",
      textTransform: "uppercase",
      ml: "sm",
    },
  },
  date: {
    component: "time" as const,
    sx: { mt: "xs", display: "block", fontSize: "xs", color: "muted" },
  },
} satisfies SlotPropsOf<RelatedArticleRowSlotMap>;

export const relatedArticleRowStyles = {
  slots: relatedArticleRowSlotComponents,
  slotProps: relatedArticleRowSlotPropsDefaults,
} as const satisfies SlotStyleConfig<RelatedArticleRowSlotMap>;
