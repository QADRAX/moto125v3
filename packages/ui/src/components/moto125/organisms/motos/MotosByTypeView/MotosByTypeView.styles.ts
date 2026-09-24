import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Container } from "../../../../generic/atoms/layout/Container/Container.js";
import { EntityGrid } from "../../../../generic/molecules/layout/EntityGrid/EntityGrid.js";
import { Heading } from "../../../../generic/atoms/typography/Heading/Heading.js";
import { Breadcrumbs } from "../../../../generic/molecules/navigation/Breadcrumbs/Breadcrumbs.js";
import { MotoMediaCard } from "../../../molecules/media/MotoMediaCard/MotoMediaCard.js";
import type { SlotPropsOf } from "../../../../../types/slots.js";
import type { SlotStyleConfig } from "../../../../../types/useSlots.js";

export const motosByTypeViewSlotComponents = {
  root: Container,
  breadcrumbs: Breadcrumbs,
  title: Heading,
  grid: EntityGrid,
  cardWrap: Box,
  card: MotoMediaCard,
} as const;

export type MotosByTypeViewSlotMap = typeof motosByTypeViewSlotComponents;

export const motosByTypeViewSlotPropsDefaults = {
  title: {
    level: 1,
    sx: { mb: "md", fontSize: "2xl", fontWeight: "bold" },
  },
  cardWrap: { sx: { hoverScale: "subtle" } },
} satisfies SlotPropsOf<MotosByTypeViewSlotMap>;

export const motosByTypeViewStyles = {
  slots: motosByTypeViewSlotComponents,
  slotProps: motosByTypeViewSlotPropsDefaults,
} as const satisfies SlotStyleConfig<MotosByTypeViewSlotMap>;
