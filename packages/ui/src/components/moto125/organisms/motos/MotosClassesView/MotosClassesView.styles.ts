import { Container } from "../../../../generic/atoms/layout/Container/Container.js";
import { EntityGrid } from "../../../../generic/molecules/layout/EntityGrid/EntityGrid.js";
import { Heading } from "../../../../generic/atoms/typography/Heading/Heading.js";
import { Breadcrumbs } from "../../../../generic/molecules/navigation/Breadcrumbs/Breadcrumbs.js";
import { TaxonomyCard } from "../../../molecules/motos/TaxonomyCard/TaxonomyCard.js";
import type { SlotPropsOf } from "../../../../../types/slots.js";
import type { SlotStyleConfig } from "../../../../../types/useSlots.js";

export const motosClassesViewSlotComponents = {
  root: Container,
  breadcrumbs: Breadcrumbs,
  title: Heading,
  grid: EntityGrid,
  card: TaxonomyCard,
} as const;

export type MotosClassesViewSlotMap = typeof motosClassesViewSlotComponents;

export const motosClassesViewSlotPropsDefaults = {
  title: {
    level: 1,
    sx: { mb: "md", fontSize: "2xl", fontWeight: "bold" },
  },
} satisfies SlotPropsOf<MotosClassesViewSlotMap>;

export const motosClassesViewStyles = {
  slots: motosClassesViewSlotComponents,
  slotProps: motosClassesViewSlotPropsDefaults,
} as const satisfies SlotStyleConfig<MotosClassesViewSlotMap>;
