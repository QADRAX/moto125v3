import type { Moto } from "@moto125/domain-types";
import type { BreadcrumbItem } from "../../../../generic/molecules/navigation/Breadcrumbs/Breadcrumbs.type.js";
import type { Sx } from "../../../../../utils/sx.js";

export type MotosByTypeViewProps = {
  title: string;
  motos: Moto[];
  breadcrumbs?: BreadcrumbItem[];
  className?: string;
  sx?: Sx;
};
