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
};

export type RelatedArticlesListProps = RelatedArticlesListOwnProps;
