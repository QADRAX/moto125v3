import type { MotoType } from "@moto125/domain-types";
import type { BreadcrumbItem } from "../../../../generic/molecules/navigation/Breadcrumbs/Breadcrumbs.type.js";
import type { Sx } from "../../../../../utils/sx.js";

export type MotosTypesViewProps = {
  title: string;
  motoTypes: MotoType[];
  counts?: Record<string, number>;
  breadcrumbs?: BreadcrumbItem[];
  className?: string;
  sx?: Sx;
};
