import type { Article } from "@moto125/domain-types";

export type BrandArticlesSectionOwnProps = {
  /** Anchor id used by the page's section links. */
  id: string;
  brand: string;
  /** Latest articles first; only the first few are shown. */
  articles: Article[];
  /** Articles about the brand on the whole site. */
  total: number;
  /** Article listing already filtered by this brand. */
  allHref: string;
};

export type BrandArticlesSectionProps = BrandArticlesSectionOwnProps;
