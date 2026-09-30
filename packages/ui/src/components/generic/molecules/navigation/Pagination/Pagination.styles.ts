import { Stack } from "../../../atoms/layout/Stack/Stack.js";
import { Anchor } from "../../../atoms/actions/Anchor/Anchor.js";
import { Text } from "../../../atoms/typography/Text/Text.js";
import type { SlotPropsOf } from "../../../../../types/slots.js";
import type { SlotStyleConfig } from "../../../../../types/useSlots.js";

/** Chrome-aligned action label — denser than filter chrome icons, readable as primary nav. */
export const paginationActionClassName =
  "inline-flex items-center justify-center min-w-9 px-2.5 py-2 font-heading text-xs font-bold uppercase tracking-[var(--tracking-wide-1)] text-[var(--color-heading)] opacity-70 transition-opacity hover:opacity-100 hover:text-[var(--color-primary)]";

export const paginationActionCurrentClassName =
  "opacity-100 text-[var(--color-primary)]";

export const paginationSlotComponents = {
  root: Stack,
  pageLink: Anchor,
  ellipsis: Text,
} as const;

export type PaginationSlotMap = typeof paginationSlotComponents;

export const paginationSlotPropsDefaults = {
  root: {
    direction: "row" as const,
    wrap: true,
    align: "center" as const,
    justify: "center" as const,
    gap: "none" as const,
    className: "gap-1 data-[catalog-pagination]:justify-center",
  },
  pageLink: {
    variant: "inherit" as const,
    underline: "none" as const,
    className: paginationActionClassName,
  },
  ellipsis: {
    component: "span" as const,
    className:
      "inline-flex min-w-9 items-center justify-center px-1.5 font-heading text-xs font-bold uppercase tracking-[var(--tracking-wide-1)] opacity-40",
    mb: "none" as const,
  },
} satisfies SlotPropsOf<PaginationSlotMap>;

export const paginationStyles = {
  slots: paginationSlotComponents,
  slotProps: paginationSlotPropsDefaults,
} as const satisfies SlotStyleConfig<PaginationSlotMap>;
