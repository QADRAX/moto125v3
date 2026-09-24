import type { Moto, MotoType } from "@moto125/domain-types";
import type { BreadcrumbItem } from "../../../../generic/molecules/navigation/Breadcrumbs/Breadcrumbs.type.js";

export type MotosTypesViewOwnProps = {
  title: string;
  motoTypes: MotoType[];
  /** Full moto universe — enables interactive nav filters. */
  motos?: Moto[];
  counts?: Record<string, number>;
  breadcrumbs?: BreadcrumbItem[];
  enableFilters?: boolean;
};

export type MotosTypesViewProps = MotosTypesViewOwnProps;
