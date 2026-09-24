import type { Article } from "@moto125/domain-types";
import type { Sx } from "../../../../../utils/sx.js";

export type RelatedArticleRowProps = {
  article: Article;
  className?: string;
  sx?: Sx;
};
