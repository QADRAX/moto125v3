import { Container } from "../../../../generic/atoms/layout/Container/Container.js";
import { Breadcrumbs } from "../../../../generic/molecules/navigation/Breadcrumbs/Breadcrumbs.js";
import { MotoPageHeader } from "../../../molecules/moto/MotoPageHeader/MotoPageHeader.js";
import { MotoFichaTecnicaBlock } from "../../../molecules/moto/MotoFichaTecnicaBlock/MotoFichaTecnicaBlock.js";
import { RelatedArticlesList } from "../../../molecules/article/RelatedArticlesList/RelatedArticlesList.js";
import { MotoImageGallery } from "../../../molecules/moto/MotoImageGallery/MotoImageGallery.js";
import type { SlotPropsOf } from "../../../../../types/slots.js";
import type { SlotStyleConfig } from "../../../../../types/useSlots.js";

export const motoViewSlotComponents = {
  root: Container,
  breadcrumbs: Breadcrumbs,
  pageHeader: MotoPageHeader,
  ficha: MotoFichaTecnicaBlock,
  relatedList: RelatedArticlesList,
  gallery: MotoImageGallery,
} as const;

export type MotoViewSlotMap = typeof motoViewSlotComponents;

export const motoViewSlotPropsDefaults =
  {} satisfies SlotPropsOf<MotoViewSlotMap>;

export const motoViewStyles = {
  slots: motoViewSlotComponents,
  slotProps: motoViewSlotPropsDefaults,
} as const satisfies SlotStyleConfig<MotoViewSlotMap>;
