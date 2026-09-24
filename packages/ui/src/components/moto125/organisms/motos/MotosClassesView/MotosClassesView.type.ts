import type { Moto, MotoClass } from "@moto125/domain-types";
import type { BreadcrumbItem } from "../../../../generic/molecules/navigation/Breadcrumbs/Breadcrumbs.type.js";

export type MotosClassesViewOwnProps = {
  motoClasses: MotoClass[];
  /** Full moto universe — enables interactive nav filters. */
  motos?: Moto[];
  /** Count keyed by `documentId` (fallback when motos not provided). */
  counts?: Record<string, number>;
  breadcrumbs?: BreadcrumbItem[];
  title?: string;
  enableFilters?: boolean;
};

export type MotosClassesViewProps = MotosClassesViewOwnProps;
