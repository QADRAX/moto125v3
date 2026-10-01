import { Box } from "../../../atoms/layout/Box/Box.js";
import { Container } from "../../../atoms/layout/Container/Container.js";
import { Heading } from "../../../atoms/typography/Heading/Heading.js";
import type { SlotPropsOf } from "../../../../../types/slots.js";
import type { SlotStyleConfig } from "../../../../../types/useSlots.js";

export const pageFrameSlotComponents = {
  root: Box,
  scope: Box,
  content: Container,
  title: Heading,
  body: Box,
} as const;

export type PageFrameSlotMap = typeof pageFrameSlotComponents;

export const pageFrameSlotPropsDefaults = {
  root: {
    "data-page-frame": true as const,
  },
  scope: {
    position: "relative" as const,
    "data-page-frame-scope": true as const,
  },
  content: {
    variant: "main" as const,
    "data-page-frame-content": true as const,
  },
  title: {
    level: 1 as const,
    visibility: "srOnly" as const,
    mb: "none" as const,
    "data-page-frame-title": true as const,
  },
  body: {},
} satisfies SlotPropsOf<PageFrameSlotMap>;

export const pageFrameStyles = {
  slots: pageFrameSlotComponents,
  slotProps: pageFrameSlotPropsDefaults,
} as const satisfies SlotStyleConfig<PageFrameSlotMap>;
