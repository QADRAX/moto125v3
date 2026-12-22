import type { Components } from "react-markdown";
import type { ArticleContentBlock, Company, Moto } from "@moto125/domain-types";
import type { ArticleBrandSheetLabels } from "../../../molecules/article/ArticleBrandSheet/ArticleBrandSheet.type.js";
import type { ArticleMotoSheetLabels } from "../../../molecules/article/ArticleMotoSheet/ArticleMotoSheet.type.js";
import type { FortalezasDebilidadesLabels } from "../../../molecules/moto/FortalezasDebilidadesBlock/FortalezasDebilidadesBlock.type.js";
import type { PrestacionesLabels } from "../../../molecules/moto/PrestacionesBlock/PrestacionesBlock.type.js";

/** Copy for the article body; build it with `articleContentLabels(m)`. */
export type ArticleContentLabels = {
  videoTitle: string;
  videoEmbed: string;
  relatedMoto: string;
  relatedMotos: string;
  relatedCompany: string;
  relatedCompanies: string;
  motoSheet: ArticleMotoSheetLabels;
  brandSheet: ArticleBrandSheetLabels;
  fortalezas: FortalezasDebilidadesLabels;
  prestaciones: PrestacionesLabels;
};

/**
 * Props for {@link ArticleContent}: CMS blocks, video, motos and brands.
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
