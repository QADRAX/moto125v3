import { Box } from "../../../atoms/layout/Box/Box.js";
import type { SlotPropsOf } from "../../../../../types/slots.js";
import type { SlotStyleConfig } from "../../../../../types/useSlots.js";

export const youTubeEmbedSlotComponents = {
  root: Box,
  aspect: Box,
  iframe: Box,
} as const;

export type YouTubeEmbedSlotMap = typeof youTubeEmbedSlotComponents;

export const youTubeEmbedSlotPropsDefaults = {
  aspect: {
    sx: { position: "relative", width: "full", aspectRatio: "video" },
  },
  iframe: {
    component: "iframe" as const,
    sx: {
      position: "absolute",
      left: "0",
      top: "0",
      height: "full",
      width: "full",
      border: "none",
    },
    loading: "lazy" as const,
    allow:
      "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share",
    referrerPolicy: "no-referrer-when-downgrade" as const,
    allowFullScreen: true,
  },
} satisfies SlotPropsOf<YouTubeEmbedSlotMap>;

export const youTubeEmbedStyles = {
  slots: youTubeEmbedSlotComponents,
  slotProps: youTubeEmbedSlotPropsDefaults,
} as const satisfies SlotStyleConfig<YouTubeEmbedSlotMap>;
