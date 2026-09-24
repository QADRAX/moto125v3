import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { SectionHeader } from "../../../../generic/molecules/content/SectionHeader/SectionHeader.js";
import { ActiveFilterToggle } from "../../../../generic/molecules/forms/ActiveFilterToggle/ActiveFilterToggle.js";
import { MotoMediaCard } from "../../media/MotoMediaCard/MotoMediaCard.js";
import { SectionTypeHeader } from "../SectionTypeHeader/SectionTypeHeader.js";
import type { SlotPropsOf } from "../../../../../types/slots.js";
import type { SlotStyleConfig } from "../../../../../types/useSlots.js";

export const brandMotoSectionsSlotComponents = {
  root: Box,
  header: SectionHeader,
  filter: ActiveFilterToggle,
  sections: Box,
  section: Box,
  sectionHeader: SectionTypeHeader,
  card: MotoMediaCard,
} as const;

export type BrandMotoSectionsSlotMap = typeof brandMotoSectionsSlotComponents;

export const brandMotoSectionsSlotPropsDefaults = {
  root: { sx: { spaceY: "xl" } },
  sections: { sx: { spaceY: "xl", mt: "xl", p: "sm" } },
  section: {
    component: "section" as const,
    sx: { mt: "none" },
  },
} satisfies SlotPropsOf<BrandMotoSectionsSlotMap>;

export const brandMotoSectionsStyles = {
  slots: brandMotoSectionsSlotComponents,
  slotProps: brandMotoSectionsSlotPropsDefaults,
} as const satisfies SlotStyleConfig<BrandMotoSectionsSlotMap>;
