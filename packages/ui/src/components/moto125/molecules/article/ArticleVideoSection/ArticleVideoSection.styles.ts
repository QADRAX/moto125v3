import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { SectionHeader } from "../../../../generic/molecules/content/SectionHeader/SectionHeader.js";
import { YouTubeEmbed } from "../../../../generic/molecules/media/YouTubeEmbed/YouTubeEmbed.js";
import type { SlotPropsOf } from "../../../../../types/slots.js";
import type { SlotStyleConfig } from "../../../../../types/useSlots.js";

export const articleVideoSectionSlotComponents = {
  root: Box,
  header: SectionHeader,
  embed: YouTubeEmbed,
} as const;

export type ArticleVideoSectionSlotMap = typeof articleVideoSectionSlotComponents;

export const articleVideoSectionSlotPropsDefaults = {
  root: {
    component: "section" as const,
    sx: { mb: "lg", spaceY: "md" },
  },
} satisfies SlotPropsOf<ArticleVideoSectionSlotMap>;

export const articleVideoSectionStyles = {
  slots: articleVideoSectionSlotComponents,
  slotProps: articleVideoSectionSlotPropsDefaults,
} as const satisfies SlotStyleConfig<ArticleVideoSectionSlotMap>;
