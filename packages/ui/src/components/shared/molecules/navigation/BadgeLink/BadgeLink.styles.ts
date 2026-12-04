import { Anchor } from "../../../atoms/actions/Anchor/Anchor.js";
import type { SlotPropsOf } from "../../../../../types/slots.js";
import type { SlotStyleConfig } from "../../../../../types/useSlots.js";

export const badgeLinkSlotComponents = {
  link: Anchor,
} as const;

export type BadgeLinkSlotMap = typeof badgeLinkSlotComponents;

export const badgeLinkSlotPropsDefaults = {
  link: {
    variant: "inherit" as const,
    sx: { noUnderline: true, display: "inlineFlex" },
  },
} satisfies SlotPropsOf<BadgeLinkSlotMap>;

export const badgeLinkStyles = {
  slots: badgeLinkSlotComponents,
  slotProps: badgeLinkSlotPropsDefaults,
} as const satisfies SlotStyleConfig<BadgeLinkSlotMap>;
