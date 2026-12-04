import type { RuleId } from "./architecture.rules.js";

/**
 * Deuda de arquitectura conocida (generada al introducir el guard).
 * SOLO puede reducirse: arregla el archivo y bórralo de aquí.
 * Nunca añadas entradas nuevas: arregla la violación.
 */
export const ARCHITECTURE_DEBT: Record<RuleId, readonly string[]> = {
  "native-html": [
    "moto125/organisms/catalog/ArticleCatalogFilterBar/ArticleCatalogFilterBar.tsx",
    "moto125/organisms/catalog/MotoCatalogFilterBar/MotoCatalogFilterBar.tsx",
    "moto125/organisms/moto/MotoGenerationStrip/MotoGenerationStrip.tsx",
    "shared/molecules/layout/PageFade/PageFade.tsx",
    "shared/molecules/media/ScrollImmersiveHero/ScrollImmersiveHero.tsx",
    "shared/molecules/media/ZoomableImage/ZoomableImage.tsx",
  ],
  "tailwind-outside-atoms": [
    "shared/molecules/media/ZoomableImage/ZoomableImage.tsx",
  ],
  "context-outside-moto125-organisms": [
    "moto125/molecules/home/ArticleCategorySection/ArticleCategorySection.tsx",
    "moto125/molecules/moto/FortalezasDebilidadesBlock/FortalezasDebilidadesBlock.tsx",
    "moto125/molecules/moto/MotoFichaTecnicaBlock/MotoFichaTecnicaBlock.tsx",
    "moto125/molecules/moto/MotoGalleryItem/MotoGalleryItem.tsx",
    "moto125/molecules/moto/MotoImageGallery/MotoImageGallery.tsx",
    "moto125/molecules/moto/PrestacionesBlock/PrestacionesBlock.tsx",
    "moto125/molecules/motos/TaxonomyCard/TaxonomyCard.tsx",
    "moto125/molecules/motos/TaxonomyListItem/TaxonomyListItem.tsx",
  ],
  "import-direction": [
    "moto125/molecules/article/ArticleContent/ArticleContent.tsx",
    "moto125/molecules/article/RelatedArticlesCarousel/RelatedArticlesCarousel.tsx",
  ],
  "moto125-sealed": [
    "moto125/molecules/article/ArticleDockEntityChip/ArticleDockEntityChip.tsx",
    "moto125/molecules/article/ArticleWatchDock/ArticleWatchDock.tsx",
    "moto125/molecules/media/ArticleMediaCard/ArticleMediaCard.type.ts",
    "moto125/molecules/media/MediaCard/MediaCard.tsx",
    "moto125/molecules/media/MotoMediaCard/MotoMediaCard.tsx",
    "moto125/molecules/motos/TaxonomyCard/TaxonomyCard.tsx",
    "moto125/organisms/browse/BrowseLayout/BrowseLayout.tsx",
  ],
  "one-component-per-file": [
    "moto125/molecules/article/ArticleDockEntityChip/ArticleDockEntityChip.tsx",
    "moto125/molecules/article/ArticleDockMark/ArticleDockMark.tsx",
    "moto125/molecules/article/ArticleOutlineDockLabel/ArticleOutlineDockLabel.tsx",
    "moto125/molecules/catalog/facetSelect.tsx",
    "moto125/molecules/media/MediaCard/MediaCard.tsx",
    "moto125/molecules/moto/MotoFichaTecnicaBlock/MotoFichaTecnicaBlock.tsx",
    "moto125/organisms/browse/BrowseChrome/BrowseChrome.tsx",
    "moto125/organisms/browse/BrowseLayout/BrowseLayout.tsx",
    "moto125/organisms/catalog/ArticleCatalogFilterBar/ArticleCatalogFilterBar.tsx",
    "moto125/organisms/catalog/BrandCatalogFilterBar/BrandCatalogFilterBar.tsx",
    "moto125/organisms/catalog/MotoCatalogFilterBar/MotoCatalogFilterBar.tsx",
    "shared/atoms/actions/Anchor/Anchor.tsx",
    "shared/atoms/forms/Switch/Switch.tsx",
    "shared/atoms/icons/PowertrainIcon.tsx",
    "shared/atoms/layout/MediaThumb/MediaThumb.tsx",
    "shared/atoms/media/FacetIcon/FacetIcon.tsx",
    "shared/atoms/media/Image/Image.tsx",
    "shared/atoms/navigation/MenuSurface/MenuSurface.tsx",
    "shared/molecules/content/DefaultMarkdownComponents/defaultMarkdownComponents.tsx",
    "shared/molecules/navigation/Menu/Menu.tsx",
    "shared/utils/MqMotionGate.tsx",
  ],
};
