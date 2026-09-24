import type { MotoClass } from "@moto125/domain-types";
import type { BreadcrumbItem } from "../../../../generic/molecules/navigation/Breadcrumbs/Breadcrumbs.type.js";
import type { Sx } from "../../../../../utils/sx.js";
import type { Container } from "../../../../generic/atoms/layout/Container/Container.js";
import type { Breadcrumbs } from "../../../../generic/molecules/navigation/Breadcrumbs/Breadcrumbs.js";
import type { Heading } from "../../../../generic/atoms/typography/Heading/Heading.js";
import type { EntityGrid } from "../../../../generic/molecules/layout/EntityGrid/EntityGrid.js";
import type { TaxonomyCard } from "../../../molecules/motos/TaxonomyCard/TaxonomyCard.js";
import type { CreateSlotsAndSlotProps } from "../../../../../types/slots.js";

type MotosClassesViewSlotMap = {
  root: typeof Container;
  breadcrumbs: typeof Breadcrumbs;
  title: typeof Heading;
  grid: typeof EntityGrid;
  card: typeof TaxonomyCard;
};

export type MotosClassesViewOwnProps = {
  motoClasses: MotoClass[];
  /** Count keyed by `documentId`. */
  counts?: Record<string, number>;
  breadcrumbs?: BreadcrumbItem[];
  title?: string;
  className?: string;
  sx?: Sx;
};

export type MotosClassesViewProps = MotosClassesViewOwnProps &
  CreateSlotsAndSlotProps<MotosClassesViewSlotMap>;
