import type { Article } from "@moto125/domain-types";

export type ArticleSuggestions = {
  articles: Article[];
  /** All matches, not only the ones returned. */
  total: number;
};

/** Host search. An empty query asks for the latest articles. */
export type SearchArticlesFn = (
  query: string,
  options: { signal: AbortSignal },
) => Promise<ArticleSuggestions>;

/** Props for the site search dialog with live article results. */
export type ArticleSearchDialogOwnProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Goes to the full results page. */
  onSearch?: (query: string) => void;
  /** Without it the dialog only submits to {@link onSearch}. */
  searchArticles?: SearchArticlesFn;
};

export type ArticleSearchDialogProps = ArticleSearchDialogOwnProps;
