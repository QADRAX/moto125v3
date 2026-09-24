import { Anchor } from "../../../../generic/atoms/actions/Anchor/Anchor.js";
import { Image } from "../../../../generic/atoms/media/Image/Image.js";
import { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import type { SlotPropsOf } from "../../../../../types/slots.js";
import type { SlotStyleConfig } from "../../../../../types/useSlots.js";

export const headerBrandSlotComponents = {
  root: Anchor,
  logo: Image,
  title: Text,
} as const;

export type HeaderBrandSlotMap = typeof headerBrandSlotComponents;

export const headerBrandSlotPropsDefaults = {
  root: {
    variant: "inherit" as const,
    sx: {
      display: "flex",
      alignItems: "center",
      gap: "md",
      noUnderline: true,
      color: "inherit",
    },
  },
  logo: {
    sx: { display: "block", width: "auto", maxWidth: "none" },
    loading: "eager" as const,
    decoding: "async" as const,
    fetchPriority: "high" as const,
    draggable: false,
  },
  title: {
    component: "span" as const,
    variant: "body" as const,
    sx: {
      font: "heading",
      fontWeight: "bold",
      color: "heading",
    },
  },
} satisfies SlotPropsOf<HeaderBrandSlotMap>;

export const headerBrandStyles = {
  slots: headerBrandSlotComponents,
  slotProps: headerBrandSlotPropsDefaults,
} as const satisfies SlotStyleConfig<HeaderBrandSlotMap>;
