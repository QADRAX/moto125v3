import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Image } from "../../../../generic/atoms/media/Image/Image.js";
import { Heading } from "../../../../generic/atoms/typography/Heading/Heading.js";
import { Anchor } from "../../../../generic/atoms/actions/Anchor/Anchor.js";
import { Markdown } from "../../../../generic/organisms/content/Markdown/Markdown.js";
import type { SlotPropsOf } from "../../../../../types/slots.js";
import type { SlotStyleConfig } from "../../../../../types/useSlots.js";

export const brandHeaderSlotComponents = {
  root: Box,
  logo: Image,
  content: Box,
  title: Heading,
  link: Anchor,
  description: Markdown,
} as const;

export type BrandHeaderSlotMap = typeof brandHeaderSlotComponents;

export const brandHeaderSlotPropsDefaults = {
  root: {
    component: "header" as const,
    sx: { mb: "sm", display: "flex", alignItems: "center", gap: "md" },
  },
  logo: { fit: "contain" as const, sx: { height: "lg", width: "auto" } },
  title: {
    level: 1,
    sx: {
      m: "none",
      fontSize: "3xl",
      fontWeight: "semibold",
      leading: "tight",
    },
  },
  link: {
    target: "_blank",
    rel: "noopener noreferrer nofollow",
    sx: { fontSize: "sm", underline: true, breakWords: true },
  },
} satisfies SlotPropsOf<BrandHeaderSlotMap>;

export const brandHeaderStyles = {
  slots: brandHeaderSlotComponents,
  slotProps: brandHeaderSlotPropsDefaults,
} as const satisfies SlotStyleConfig<BrandHeaderSlotMap>;
