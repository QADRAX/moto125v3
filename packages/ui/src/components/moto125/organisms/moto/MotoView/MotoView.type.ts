import type { Article, Moto } from "@moto125/domain-types";
import type { BreadcrumbItem } from "../../../../generic/molecules/navigation/Breadcrumbs/Breadcrumbs.type.js";

export type MotoViewOwnProps = {
  moto: Moto;
  breadcrumbs?: BreadcrumbItem[];
  relatedArticles?: Article[];
};

export type MotoViewProps = MotoViewOwnProps;
