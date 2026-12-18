import type { UiMessages } from "../../../../../messages/types.js";
import type { ArticleContentLabels } from "./ArticleContent.type.js";

/** Pick the article body copy from the product messages. */
export function articleContentLabels(m: UiMessages): ArticleContentLabels {
  return {
    videoTitle: m.article.videoTitle,
    videoEmbed: m.article.videoEmbed,
    relatedMotos: m.article.relatedMotos,
    relatedCompanies: m.article.relatedCompanies,
    fortalezas: m.fortalezas,
    prestaciones: { ...m.prestaciones, noData: m.common.noData },
  };
}
