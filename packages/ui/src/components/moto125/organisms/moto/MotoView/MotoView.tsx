"use client";

import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";
import { formatMessage } from "../../../../../messages/merge.js";
import { BrowseLayout } from "../../browse/BrowseLayout/BrowseLayout.js";
import { MotoPageHeader } from "../../../molecules/moto/MotoPageHeader/MotoPageHeader.js";
import { MotoFichaTecnicaBlock } from "../../../molecules/moto/MotoFichaTecnicaBlock/MotoFichaTecnicaBlock.js";
import { MotoImageGallery } from "../../../molecules/moto/MotoImageGallery/MotoImageGallery.js";
import { RelatedArticlesList } from "../../../molecules/article/RelatedArticlesList/RelatedArticlesList.js";
import { MotoGenerationStrip } from "../../../organisms/moto/MotoGenerationStrip/MotoGenerationStrip.js";
import { RelatedCatalogRail } from "../../../organisms/catalog/RelatedCatalogRail/RelatedCatalogRail.js";
import type { MotoViewProps } from "./MotoView.type.js";

/** Moto detail page: dock trail + header → generations → ficha → rails → gallery. */
export function MotoView({
  moto,
  breadcrumbs,
  relatedArticles,
  generations,
  relatedByType,
  relatedByTypeHref,
  relatedByBrand,
  relatedByBrandHref,
  hrefQuery,
}: MotoViewProps) {
  const m = useUiMessages();
  const brandName = moto.company?.name;

  return (
    <BrowseLayout breadcrumbs={breadcrumbs}>
      <MotoPageHeader moto={moto} />
      {generations?.length ? (
        <MotoGenerationStrip
          current={moto}
          generations={generations}
          hrefQuery={hrefQuery}
        />
      ) : null}
      <MotoFichaTecnicaBlock ficha={moto.fichaTecnica} />
      {relatedByType?.length ? (
        <RelatedCatalogRail
          title={m.catalog.relatedByType}
          motos={relatedByType}
          viewAllHref={relatedByTypeHref}
          hrefQuery={hrefQuery}
        />
      ) : null}
      {relatedByBrand?.length && brandName ? (
        <RelatedCatalogRail
          title={formatMessage(m.catalog.relatedByBrand, { brand: brandName })}
          motos={relatedByBrand}
          viewAllHref={relatedByBrandHref}
          hrefQuery={hrefQuery}
        />
      ) : null}
      <RelatedArticlesList
        articles={relatedArticles}
        labels={{
          title: m.related.listTitle,
          fallbackTitle: m.related.articleFallback,
          loadMore: m.common.loadMore,
          loadMoreAria: m.common.loadMoreAria,
        }}
      />
      <MotoImageGallery moto={moto} />
    </BrowseLayout>
  );
}
