import type { Components } from "react-markdown";
import type { ArticleContentBlock, Company, Moto } from "@moto125/domain-types";
import type { FortalezasDebilidadesLabels } from "../../../molecules/moto/FortalezasDebilidadesBlock/FortalezasDebilidadesBlock.type.js";
import type { PrestacionesLabels } from "../../../molecules/moto/PrestacionesBlock/PrestacionesBlock.type.js";

/** Copy for the article body; build it with `articleContentLabels(m)`. */
export type ArticleContentLabels = {
  videoTitle: string;
  videoEmbed: string;
  relatedMotos: string;
  relatedCompanies: string;
  fortalezas: FortalezasDebilidadesLabels;
  prestaciones: PrestacionesLabels;
};

/**
 * Props for {@link ArticleContent}: article body (CMS blocks, optional related).
 * Video / related entities can be suppressed when hosted in the watch dock.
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
  /** When false, omit in-body YouTube section (default true). */
  showVideo?: boolean;
  /** When false, omit related motos/companies sections (default true). */
  showRelated?: boolean;
};

export type ArticleContentProps = ArticleContentOwnProps;
