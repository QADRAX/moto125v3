import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Container } from "../../../../generic/atoms/layout/Container/Container.js";
import { Heading } from "../../../../generic/atoms/typography/Heading/Heading.js";
import { TextField } from "../../../../generic/atoms/forms/TextField/TextField.js";
import { Breadcrumbs } from "../../../../generic/molecules/navigation/Breadcrumbs/Breadcrumbs.js";
import { CompanyMediaCard } from "../../../molecules/media/CompanyMediaCard/CompanyMediaCard.js";
import type { SlotPropsOf } from "../../../../../types/slots.js";
import type { SlotStyleConfig } from "../../../../../types/useSlots.js";

export const brandsListViewSlotComponents = {
  root: Container,
  breadcrumbs: Breadcrumbs,
  title: Heading,
  searchField: TextField,
  grid: Box,
  card: CompanyMediaCard,
} as const;

export type BrandsListViewSlotMap = typeof brandsListViewSlotComponents;

export const brandsListViewSlotPropsDefaults = {
  title: {
    level: 1,
    sx: { mb: "md", fontSize: "2xl", fontWeight: "bold" },
  },
  searchField: {
    type: "search" as const,
    sx: { mb: "lg", width: "full", maxWidth: "md" },
  },
  grid: {
    sx: {
      display: "grid",
      gridCols: 4,
      gap: "lg",
    },
  },
} satisfies SlotPropsOf<BrandsListViewSlotMap>;

export const brandsListViewStyles = {
  slots: brandsListViewSlotComponents,
  slotProps: brandsListViewSlotPropsDefaults,
} as const satisfies SlotStyleConfig<BrandsListViewSlotMap>;
