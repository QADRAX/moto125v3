/**
 * Props for {@link ArticleVideoSection}.
 * Labels come from the organism parent (no Context in molecules).
 */
export type ArticleVideoSectionOwnProps = {
  src: string;
  /** Embed accessible name. */
  title: string;
  /** Section heading. */
  heading: string;
};

export type ArticleVideoSectionProps = ArticleVideoSectionOwnProps;
