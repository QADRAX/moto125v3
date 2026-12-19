import type { Article } from "@moto125/domain-types";
import type { UiLinkComponent } from "../../../../../types/link.js";

export type SearchResultRowOwnProps = {
  article: Article;
  /** Escaped excerpt with the match in `<mark>` (see `makeArticleSnippet`). */
  snippetHtml?: string;
  /**
   * `search` (default) or `catalog`: larger cover, type as a badge and
   * excerpt from `md` up.
   */
  appearance?: "search" | "catalog";
  /** Highlighted in the title. */
  query?: string;
  /** Host link component (default `<a>`). */
  Link?: UiLinkComponent;
};

export type SearchResultRowProps = SearchResultRowOwnProps;
