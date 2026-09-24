import type { Article, Moto } from "@moto125/domain-types";
import type { BreadcrumbItem } from "../../../../generic/molecules/navigation/Breadcrumbs/Breadcrumbs.type.js";
import type { Sx } from "../../../../../utils/sx.js";

export type MotoViewOwnProps = {
  moto: Moto;
  breadcrumbs?: BreadcrumbItem[];
  relatedArticles?: Article[];
  className?: string;
  sx?: Sx;
};

export type MotoViewProps = MotoViewOwnProps;
