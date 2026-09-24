import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import { Badge } from "../../../../generic/atoms/feedback/Badge/Badge.js";
import { YouTubeLink } from "../../../../generic/molecules/media/YouTubeLink/YouTubeLink.js";
import type { SlotPropsOf } from "../../../../../types/slots.js";
import type { SlotStyleConfig } from "../../../../../types/useSlots.js";

export const articlePageHeroSlotComponents = {
  root: Box,
  media: Box,
  overlay: Box,
  content: Box,
  title: Text,
  meta: Text,
  badge: Badge,
  youtubeLink: YouTubeLink,
} as const;

export type ArticlePageHeroSlotMap = typeof articlePageHeroSlotComponents;

export const articlePageHeroSlotPropsDefaults = {
  root: {
    component: "header" as const,
    sx: { mx: "auto", maxWidth: "page" },
  },
  media: {
    sx: { position: "relative", display: "block" },
  },
  overlay: {
    "aria-hidden": true,
    sx: { absoluteFill: true, pointerEvents: "none", opacity: "soft" },
  },
  content: {
    sx: {
      position: "absolute",
      inset: "x0",
      bottom: "0",
      p: "md",
    },
  },
  title: {
    component: "h1" as const,
    variant: "body" as const,
    sx: {
      m: "none",
      font: "heading",
      fontWeight: "bold",
      color: "white",
      fontSize: "3xl",
      leading: "tight",
      textTransform: "uppercase",
      dropShadow: true,
    },
  },
  meta: {
    component: "p" as const,
    variant: "caption" as const,
    sx: {
      mt: "sm",
      mb: "none",
      color: "whiteMuted",
      display: "flex",
      flexWrap: "wrap",
      alignItems: "center",
      gap: "sm",
    },
  },
  badge: { color: "primary" as const },
} satisfies SlotPropsOf<ArticlePageHeroSlotMap>;

export const articlePageHeroStyles = {
  slots: articlePageHeroSlotComponents,
  slotProps: articlePageHeroSlotPropsDefaults,
} as const satisfies SlotStyleConfig<ArticlePageHeroSlotMap>;
