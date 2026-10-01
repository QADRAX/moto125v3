import type { Components } from "react-markdown";
import type { ArticleContentBlock, Company, Moto } from "@moto125/domain-types";

export type ArticleContentLabels = {
  videoTitle: string;
  videoEmbed: string;
  relatedMotos: string;
  relatedCompanies: string;
};

/**
 * Props for {@link ArticleContent}: article body (CMS blocks, video, related entities).
 */
export type ArticleContentOwnProps = {
  blocks?: ArticleContentBlock[] | null;
  youtubeLink?: string | null;
  youtubeTitle?: string | null;
  motos?: Moto[] | null;
  companies?: Company[] | null;
  labels: ArticleContentLabels;
  /** Forwarded to each {@link ArticleMarkdown} block. */
  markdownComponents?: Partial<Components>;
};

export type ArticleContentProps = ArticleContentOwnProps;
