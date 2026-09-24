import type { Article } from "@moto125/domain-types";

/** Props for {@link ArticleFooter}: tag list under article content. */
export type ArticleFooterProps = {
  article: Article;
  className?: string;
};
