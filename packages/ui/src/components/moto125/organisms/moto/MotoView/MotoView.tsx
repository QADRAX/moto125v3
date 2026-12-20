"use client";

import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";
import { formatMessage } from "../../../../../messages/merge.js";
import { articleCatalogHref } from "../../../../../utils/catalog/searchParams.js";
import { SectionNav } from "../../../../shared/molecules/navigation/SectionNav/SectionNav.js";
import { MotoFichaTecnicaBlock } from "../../../molecules/moto/MotoFichaTecnicaBlock/MotoFichaTecnicaBlock.js";
import { BrowseLayout } from "../../browse/BrowseLayout/BrowseLayout.js";
import { MotoAlternatives } from "../MotoAlternatives/MotoAlternatives.js";
import { MotoArticlesSection } from "../MotoArticlesSection/MotoArticlesSection.js";
import { MotoHero } from "../MotoHero/MotoHero.js";
import { MotoRivals } from "../MotoRivals/MotoRivals.js";
import { MOTO_SECTION_IDS } from "./MotoView.constants.js";
import type { MotoViewProps } from "./MotoView.type.js";

/** Moto page: photos and price, specs, what we wrote about it, alternatives. */
export function MotoView({
  moto,
  breadcrumbs,
  relatedArticles = [],
  mentionArticles = [],
  articlesTotal,
  generations,
  relatedByType = [],
  relatedByTypeHref,
  relatedByBrand = [],
  relatedByBrandHref,
  compareHref,
  rivals = [],
  hrefQuery,
}: MotoViewProps) {
  const m = useUiMessages();
  const articlesCount = relatedArticles.length + mentionArticles.length;
  const total = articlesTotal ?? articlesCount;
  const hasAlternatives = relatedByType.length + relatedByBrand.length > 0;

  const sections = [
    { id: MOTO_SECTION_IDS.specs, label: m.motos.specsShort },
    ...(articlesCount > 0
      ? [
          {
            id: MOTO_SECTION_IDS.articles,
            label: m.nav.articulos,
            count: total,
          },
        ]
      : []),
    ...(hasAlternatives
      ? [{ id: MOTO_SECTION_IDS.alternatives, label: m.motos.alternatives }]
      : []),
  ];

  return (
    <BrowseLayout
      breadcrumbs={breadcrumbs}
      outline={
        sections.length > 1 ? (
          <SectionNav items={sections} ariaLabel={m.catalog.sectionNavAria} />
        ) : undefined
      }
    >
      <MotoHero
        moto={moto}
        generations={generations}
        compareHref={compareHref}
        hrefQuery={hrefQuery}
      />
      <MotoFichaTecnicaBlock
        id={MOTO_SECTION_IDS.specs}
        ficha={moto.fichaTecnica}
        labels={{ ...m.fichaTecnica, noData: m.common.noData }}
      />
      <MotoRivals motoId={moto.moto125Id} rivals={rivals} />
      {articlesCount > 0 ? (
        <MotoArticlesSection
          id={MOTO_SECTION_IDS.articles}
          about={relatedArticles}
          mentions={mentionArticles}
          total={total}
          allHref={articleCatalogHref("/articulos", {
            motos: [moto.moto125Id],
          })}
        />
      ) : null}
      <MotoAlternatives
        id={MOTO_SECTION_IDS.alternatives}
        hrefQuery={hrefQuery}
        groups={[
          {
            id: "type",
            label:
              moto.motoType?.fullName ??
              moto.motoType?.name ??
              m.catalog.relatedByType,
            motos: relatedByType,
            allHref: relatedByTypeHref,
          },
          {
            id: "brand",
            label: formatMessage(m.motos.alternativesMore, {
              brand: moto.company?.name ?? "",
            }),
            motos: relatedByBrand,
            allHref: relatedByBrandHref,
          },
        ]}
      />
    </BrowseLayout>
  );
}
