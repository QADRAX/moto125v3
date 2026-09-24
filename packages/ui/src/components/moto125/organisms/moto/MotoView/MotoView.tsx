"use client";

import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";
import { formatMessage } from "../../../../../messages/merge.js";
import { Container } from "../../../../generic/atoms/layout/Container/Container.js";
import { Breadcrumbs } from "../../../../generic/molecules/navigation/Breadcrumbs/Breadcrumbs.js";
import { MotoPageHeader } from "../../../molecules/moto/MotoPageHeader/MotoPageHeader.js";
import { MotoFichaTecnicaBlock } from "../../../molecules/moto/MotoFichaTecnicaBlock/MotoFichaTecnicaBlock.js";
import { MotoImageGallery } from "../../../molecules/moto/MotoImageGallery/MotoImageGallery.js";
import { RelatedArticlesList } from "../../../molecules/article/RelatedArticlesList/RelatedArticlesList.js";
import { MotoGenerationStrip } from "../../../molecules/catalog/MotoGenerationStrip/MotoGenerationStrip.js";
import { RelatedCatalogRail } from "../../../molecules/catalog/RelatedCatalogRail/RelatedCatalogRail.js";
import type { MotoViewProps } from "./MotoView.type.js";

/** Moto detail page: header → generations → ficha → related rails → articles → gallery. */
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
    <Container>
      {breadcrumbs?.length ? <Breadcrumbs items={breadcrumbs} /> : null}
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
      <RelatedArticlesList articles={relatedArticles} />
      <MotoImageGallery moto={moto} />
    </Container>
  );
}
