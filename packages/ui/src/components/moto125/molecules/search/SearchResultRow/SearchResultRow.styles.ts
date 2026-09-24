import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Anchor } from "../../../../generic/atoms/actions/Anchor/Anchor.js";
import { Image } from "../../../../generic/atoms/media/Image/Image.js";
import { Heading } from "../../../../generic/atoms/typography/Heading/Heading.js";
import { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import type { SlotPropsOf } from "../../../../../types/slots.js";
import type { SlotStyleConfig } from "../../../../../types/useSlots.js";

export const searchResultRowSlotComponents = {
  root: Box,
  link: Anchor,
  media: Image,
  content: Box,
  title: Heading,
  snippet: Text,
  date: Text,
} as const;

export type SearchResultRowSlotMap = typeof searchResultRowSlotComponents;

export const searchResultRowSlotPropsDefaults = {
  root: {
    component: "li" as const,
    sx: {
      rounded: "lg",
      border: "default",
      p: "md",
      hoverBg: "subtle",
      transition: "colors",
    },
  },
  link: { sx: { display: "flex", gap: "md", group: true } },
  media: {
    loading: "lazy" as const,
    fit: "cover" as const,
    sx: { height: "xl", rounded: "md", shrink: 0 },
  },
  content: { sx: { minWidth: 0 } },
  title: {
    level: 2,
    sx: {
      m: "none",
      fontSize: "lg",
      fontWeight: "semibold",
      transition: "colors",
      color: "heading",
    },
  },
  snippet: {
    component: "p" as const,
    sx: {
      mt: "xs",
      fontSize: "sm",
      opacity: "muted",
      lineClamp: 3,
    },
  },
  date: {
    component: "p" as const,
    sx: { mt: "xs", fontSize: "xs", opacity: "muted" },
  },
} satisfies SlotPropsOf<SearchResultRowSlotMap>;

export const searchResultRowStyles = {
  slots: searchResultRowSlotComponents,
  slotProps: searchResultRowSlotPropsDefaults,
} as const satisfies SlotStyleConfig<SearchResultRowSlotMap>;
