import { Menu } from "../../navigation/Menu/Menu.js";
import { Text } from "../../../atoms/typography/Text/Text.js";
import type { SlotPropsOf } from "../../../../../types/slots.js";
import type { SlotStyleConfig } from "../../../../../types/useSlots.js";

export const paginationPageSizeSlotComponents = {
  root: Menu,
  triggerLabel: Text,
} as const;

export type PaginationPageSizeSlotMap = typeof paginationPageSizeSlotComponents;

/**
 * Text-only dock meta trigger — no bordered facet chrome.
 * Flattens IconButton padding/hover so it reads like summary copy.
 */
export const paginationPageSizeSlotPropsDefaults = {
  root: {
    size: "sm" as const,
    closeOnSelect: true,
    anchorSide: "up" as const,
    exclusiveId: "pagination-page-size",
  },
  triggerLabel: {
    component: "span" as const,
    variant: "dockMeta" as const,
    mb: "none" as const,
    opacity: "muted" as const,
    leading: "none" as const,
  },
} satisfies SlotPropsOf<PaginationPageSizeSlotMap>;

export const paginationPageSizeStyles = {
  slots: paginationPageSizeSlotComponents,
  slotProps: paginationPageSizeSlotPropsDefaults,
} as const satisfies SlotStyleConfig<PaginationPageSizeSlotMap>;
