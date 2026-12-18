import type { Article } from "@moto125/domain-types";

export type RelatedArticlesListLabels = {
  title: string;
  fallbackTitle: string;
  loadMore: string;
  loadMoreAria: string;
};

export type RelatedArticlesListOwnProps = {
  articles?: Article[] | null;
  labels: RelatedArticlesListLabels;
  limit?: number;
  batchSize?: number;
  /** Use 3 when the list sits inside another section. @default 2 */
  headingLevel?: 2 | 3;
};

export type RelatedArticlesListProps = RelatedArticlesListOwnProps;
