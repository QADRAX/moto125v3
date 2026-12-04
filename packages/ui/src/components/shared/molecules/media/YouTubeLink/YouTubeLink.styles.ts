import { Box } from "../../../atoms/layout/Box/Box.js";
import { YouTubeIcon } from "../../../atoms/icons/YouTubeIcon.js";
import type { SlotPropsOf } from "../../../../../types/slots.js";
import type { SlotStyleConfig } from "../../../../../types/useSlots.js";

export const youTubeLinkSlotComponents = {
  root: Box,
  icon: YouTubeIcon,
} as const;

export type YouTubeLinkSlotMap = typeof youTubeLinkSlotComponents;

export const youTubeLinkSlotPropsDefaults = {
  root: {
    sx: {
      display: "inlineFlex",
      alignItems: "center",
      justifyContent: "center",
      color: "white",
      cursor: "pointer",
      bg: "transparent",
      border: "none",
      p: "none",
    },
  },
} satisfies SlotPropsOf<YouTubeLinkSlotMap>;

export const youTubeLinkStyles = {
  slots: youTubeLinkSlotComponents,
  slotProps: youTubeLinkSlotPropsDefaults,
} as const satisfies SlotStyleConfig<YouTubeLinkSlotMap>;
