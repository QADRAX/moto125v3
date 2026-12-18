import type { Components } from "react-markdown";

export type ArticleMarkdownOwnProps = {
  source: string;
  /**
   * Partial override map merged on top of {@link articleMarkdownComponents}
   * (e.g. GA-tracked links/headings from the host app).
   */
  components?: Partial<Components>;
};

export type ArticleMarkdownProps = ArticleMarkdownOwnProps;
