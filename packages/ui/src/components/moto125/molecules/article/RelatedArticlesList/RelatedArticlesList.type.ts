import type { Article } from "@moto125/domain-types";
import type { Sx } from "../../../../../utils/sx.js";

export type RelatedArticlesListProps = {
  articles?: Article[] | null;
  title?: string;
  limit?: number;
  batchSize?: number;
  className?: string;
  sx?: Sx;
};
