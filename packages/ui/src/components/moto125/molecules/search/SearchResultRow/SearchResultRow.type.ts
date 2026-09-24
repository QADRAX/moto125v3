import type { Article } from "@moto125/domain-types";
import type { Sx } from "../../../../../utils/sx.js";

export type SearchResultRowProps = {
  article: Article;
  snippetHtml?: string;
  className?: string;
  sx?: Sx;
};
