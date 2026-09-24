import type { Article } from "@moto125/domain-types";
import type { Sx } from "../../../../../utils/sx.js";

/** Props for {@link ArticleCategorySection}: home category row. */
export type ArticleCategorySectionProps = {
  title: string;
  moreHref: string;
  articles: Article[];
  moreLabel?: string;
  className?: string;
  sx?: Sx;
};
