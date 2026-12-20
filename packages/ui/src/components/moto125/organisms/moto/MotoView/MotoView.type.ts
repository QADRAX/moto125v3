import type { Article, Moto } from "@moto125/domain-types";
import type { CompareMoto } from "../../../../../utils/compare/types.js";
import type { BreadcrumbItem } from "../../../../shared/molecules/navigation/Breadcrumbs/Breadcrumbs.type.js";

export type MotoViewOwnProps = {
  moto: Moto;
  breadcrumbs?: BreadcrumbItem[];
  /** Articles about this moto, most useful first. */
  relatedArticles?: Article[];
  /** Articles that only mention it. */
  mentionArticles?: Article[];
  /** Every article linked to the moto (defaults to the two lists). */
  articlesTotal?: number;
  /** Sibling generations (same modelName + brand). */
  generations?: Moto[];
  /** Other motos of the same type. */
  relatedByType?: Moto[];
  relatedByTypeHref?: string;
  /** Other motos of the same brand. */
  relatedByBrand?: Moto[];
  relatedByBrandHref?: string;
  /** Comparator with this moto; only when it has figures to compare. */
  compareHref?: string;
  /** Motos to offer a comparison with. */
  rivals?: CompareMoto[];
  /** Preserves inbound catalog filters on internal links. */
  hrefQuery?: Record<string, string>;
};

export type MotoViewProps = MotoViewOwnProps;
