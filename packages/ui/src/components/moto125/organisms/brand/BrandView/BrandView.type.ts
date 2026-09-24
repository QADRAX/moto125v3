import type { Article, Company, Moto, MotoType } from "@moto125/domain-types";
import type { BreadcrumbItem } from "../../../../generic/molecules/navigation/Breadcrumbs/Breadcrumbs.type.js";
import type { Sx } from "../../../../../utils/sx.js";

export type BrandViewProps = {
  company: Company;
  breadcrumbs?: BreadcrumbItem[];
  relatedArticles?: Article[];
  motos?: Moto[];
  motoTypes?: MotoType[];
  defaultActiveOnly?: boolean;
  className?: string;
  sx?: Sx;
};
