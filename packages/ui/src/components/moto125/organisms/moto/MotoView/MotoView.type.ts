import type { Article, Moto } from "@moto125/domain-types";
import type { BreadcrumbItem } from "../../../../generic/molecules/navigation/Breadcrumbs/Breadcrumbs.type.js";

export type MotoViewOwnProps = {
  moto: Moto;
  breadcrumbs?: BreadcrumbItem[];
  relatedArticles?: Article[];
  /** Sibling generations (same modelName + brand). */
  generations?: Moto[];
  /** Other motos of the same type. */
  relatedByType?: Moto[];
  relatedByTypeHref?: string;
  /** Other motos of the same brand. */
  relatedByBrand?: Moto[];
  relatedByBrandHref?: string;
  /** Preserves inbound catalog filters on internal links. */
  hrefQuery?: Record<string, string>;
};

export type MotoViewProps = MotoViewOwnProps;
