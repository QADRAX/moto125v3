import type { Article, Company, Moto } from "@moto125/domain-types";
import type { BreadcrumbItem } from "../../../../shared/molecules/navigation/Breadcrumbs/Breadcrumbs.type.js";
import type { MotoCatalogQuery } from "../../../../../utils/catalog/types.js";

export type BrandViewOwnProps = {
  company: Company;
  breadcrumbs?: BreadcrumbItem[];
  /** Latest articles about the brand, newest first. */
  relatedArticles?: Article[];
  /** Articles about the brand on the whole site (defaults to the list length). */
  articlesTotal?: number;
  /** Every moto of the brand, on sale or not. */
  motos?: Moto[];
  pathname?: string;
  query?: MotoCatalogQuery;
  /** Flat popularidad scores for the models section. */
  popularityByMotoId?: Record<string, number>;
};

export type BrandViewProps = BrandViewOwnProps;
