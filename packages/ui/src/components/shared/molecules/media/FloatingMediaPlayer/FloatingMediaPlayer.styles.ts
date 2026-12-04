import { Box } from "../../../atoms/layout/Box/Box.js";
import { Stack } from "../../../atoms/layout/Stack/Stack.js";
import { ButtonBase } from "../../../atoms/actions/ButtonBase/ButtonBase.js";
import type { SlotPropsOf } from "../../../../../types/slots.js";
import type { SlotStyleConfig } from "../../../../../types/useSlots.js";

export const floatingMediaPlayerSlotComponents = {
  root: Box,
  frame: Box,
  media: Box,
  chrome: Stack,
  dragHandle: ButtonBase,
  close: ButtonBase,
  resizeHandle: ButtonBase,
} as const;

export type FloatingMediaPlayerSlotMap = typeof floatingMediaPlayerSlotComponents;

export const floatingMediaPlayerSlotPropsDefaults = {
  root: {
    position: "relative" as const,
    "data-floating-media-player": true as const,
  },
  frame: {
    position: "relative" as const,
    overflow: "hidden" as const,
    bg: "surface" as const,
    border: "default" as const,
    "data-floating-media-frame": true as const,
  },
  media: {
    width: "full" as const,
    height: "full" as const,
    "data-floating-media-surface": true as const,
  },
  chrome: {
    direction: "row" as const,
    align: "center" as const,
    justify: "between" as const,
    gap: "sm" as const,
    width: "full" as const,
    position: "absolute" as const,
    "data-floating-media-chrome": true as const,
    style: {
      top: 0,
      left: 0,
      right: 0,
      zIndex: 2,
      padding: "4px 8px",
      color: "#fff",
      background:
        "linear-gradient(to bottom, color-mix(in srgb, #000 55%, transparent), transparent)",
    },
  },
  dragHandle: {
    type: "button" as const,
    focusRing: "dark" as const,
    style: { color: "#fff" },
  },
  close: {
    type: "button" as const,
    focusRing: "dark" as const,
    style: { color: "#fff" },
  },
  resizeHandle: {
    type: "button" as const,
    focusRing: "dark" as const,
    "data-floating-media-resize": true as const,
    style: {
      position: "absolute" as const,
      right: 0,
      bottom: 0,
      zIndex: 2,
      padding: "6px 8px",
      cursor: "nwse-resize",
      touchAction: "none",
      color: "#fff",
    },
  },
} satisfies SlotPropsOf<FloatingMediaPlayerSlotMap>;

export const floatingMediaPlayerStyles = {
  slots: floatingMediaPlayerSlotComponents,
  slotProps: floatingMediaPlayerSlotPropsDefaults,
} as const satisfies SlotStyleConfig<FloatingMediaPlayerSlotMap>;
