import type { Article } from "@moto125/domain-types";

export type MotoArticlesSectionOwnProps = {
  /** Anchor id used by the page's section links. */
  id: string;
  /** Articles about this moto, most useful first. */
  about: Article[];
  /** Articles that only mention it. */
  mentions: Article[];
  /** Every article linked to the moto on the site. */
  total: number;
  /** Article listing already filtered by this moto. */
  allHref: string;
};

export type MotoArticlesSectionProps = MotoArticlesSectionOwnProps;
