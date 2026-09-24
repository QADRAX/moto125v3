import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Container } from "../../../../generic/atoms/layout/Container/Container.js";
import { Breadcrumbs } from "../../../../generic/molecules/navigation/Breadcrumbs/Breadcrumbs.js";
import { BrandHeader } from "../../../molecules/brand/BrandHeader/BrandHeader.js";
import { BrandMotoSections } from "../../../molecules/brand/BrandMotoSections/BrandMotoSections.js";
import { RelatedArticlesList } from "../../../molecules/article/RelatedArticlesList/RelatedArticlesList.js";
import type { SlotPropsOf } from "../../../../../types/slots.js";
import type { SlotStyleConfig } from "../../../../../types/useSlots.js";

export const brandViewSlotComponents = {
  root: Container,
  breadcrumbs: Breadcrumbs,
  brandHeader: BrandHeader,
  relatedList: RelatedArticlesList,
  motoSectionsWrap: Box,
  motoSections: BrandMotoSections,
} as const;

export type BrandViewSlotMap = typeof brandViewSlotComponents;

export const brandViewSlotPropsDefaults = {
  motoSectionsWrap: { sx: { mt: "xl" } },
} satisfies SlotPropsOf<BrandViewSlotMap>;

export const brandViewStyles = {
  slots: brandViewSlotComponents,
  slotProps: brandViewSlotPropsDefaults,
} as const satisfies SlotStyleConfig<BrandViewSlotMap>;
