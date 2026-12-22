import { motoKeyFactsLabels } from "../../../molecules/moto/MotoKeyFacts/MotoKeyFacts.utils.js";
import type { UiMessages } from "../../../../../messages/types.js";
import type { ArticleContentLabels } from "./ArticleContent.type.js";

/** Pick the article body copy from the product messages. */
export function articleContentLabels(m: UiMessages): ArticleContentLabels {
  return {
    videoTitle: m.article.videoTitle,
    videoEmbed: m.article.videoEmbed,
    relatedMoto: m.article.relatedMoto,
    relatedMotos: m.article.relatedMotos,
    relatedCompany: m.article.relatedCompany,
    relatedCompanies: m.article.relatedCompanies,
    motoSheet: {
      ficha: m.article.motoSheetLink,
      facts: motoKeyFactsLabels(m.motos),
    },
    brandSheet: { ficha: m.article.brandSheetLink },
    fortalezas: m.fortalezas,
    prestaciones: { ...m.prestaciones, noData: m.common.noData },
  };
}
