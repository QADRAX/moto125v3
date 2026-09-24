import type { Article, Company, Moto, MotoType } from "@moto125/domain-types";
import type { BreadcrumbItem } from "../../../../generic/molecules/navigation/Breadcrumbs/Breadcrumbs.type.js";
import type {
  MotoCatalogQuery,
  MotoFacetOptions,
} from "../../../../../utils/catalog/types.js";

export type BrandViewOwnProps = {
  company: Company;
  breadcrumbs?: BreadcrumbItem[];
  relatedArticles?: Article[];
  motos?: Moto[];
  motoTypes?: MotoType[];
  defaultActiveOnly?: boolean;
  pathname?: string;
  query?: MotoCatalogQuery;
  facets?: MotoFacetOptions;
};

export type BrandViewProps = BrandViewOwnProps;
