export { selectRelatedArticles } from "./utils/selectRelatedArticles.js";
export {
  slimArticleForCard,
  slimArticlesForCards,
} from "./utils/slimArticleCard.js";
export {
  selectArticlesForCompany,
  selectArticlesForMoto,
  selectArticlesForMotoClass,
  selectArticlesForMotoType,
} from "./utils/selectEntityArticles.js";
export type { SelectEntityArticlesOpts } from "./utils/selectEntityArticles.js";
export {
  ARTICLE_DESCRIPTION_MAX_LENGTH,
  computeArticleDescription,
  extractArticleDescriptionFromMarkdown,
} from "./utils/articleDescription.js";
export { splitMotoArticles } from "./utils/splitMotoArticles.js";
export type { MotoArticles } from "./utils/splitMotoArticles.js";

export {
  mapArticleToMediaCardItem,
  mapArticleToFeaturedItem,
  mapMotoToMediaCardItem,
  mapCompanyToMediaCardItem,
} from "./mappers/mediaCardMappers.js";

export { buildPrimaryNav, buildNavFromArticleTypes } from "./nav/navModel.js";
export type {
  NavMenuItem,
  NavMenuLink,
  ArticleTypeNavInput,
} from "./nav/navModel.js";

export { articleMarkdownComponents } from "./markdown/articleMarkdownComponents.js";
export {
  taxonomyCountLabel,
  taxonomyExploreLabel,
} from "./utils/taxonomyLabels.js";
export type { TaxonomyLabels } from "./utils/taxonomyLabels.js";
