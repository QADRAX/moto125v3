"use client";

import * as React from "react";
import {
  useUi,
  useUiMessages,
} from "../../../../../contexts/UiProvider/UiProvider.js";
import { useBrowseQueryState } from "../../../../../hooks/useBrowseQueryState.js";
import {
  articleCatalogHref,
  motoCatalogHref,
} from "../../../../../utils/catalog/index.js";
import type { MotoCatalogQuery } from "../../../../../utils/catalog/types.js";
import { slugify } from "../../../../../utils/slugify.js";
import { SectionNav } from "../../../../shared/molecules/navigation/SectionNav/SectionNav.js";
import { BrowseLayout } from "../../browse/BrowseLayout/BrowseLayout.js";
import { BrandArticlesSection } from "../BrandArticlesSection/BrandArticlesSection.js";
import { BrandHeader } from "../BrandHeader/BrandHeader.js";
import { BrandModelsSection } from "../BrandModelsSection/BrandModelsSection.js";
import { ARTICLES_PATH, BRAND_SECTION_IDS } from "./BrandView.constants.js";
import type { BrandViewProps } from "./BrandView.type.js";

/**
 * Brand page: identity, then models and articles as separate sections. Each
 * section owns its controls; the dock only tells where you are.
 */
export function BrandView({
  company,
  breadcrumbs,
  relatedArticles,
  articlesTotal,
  motos,
  pathname,
  query: controlledQuery,
  popularityByMotoId,
}: BrandViewProps) {
  const m = useUiMessages();
  const { navigate } = useUi();

  const { query, patchQuery } = useBrowseQueryState<MotoCatalogQuery>({
    query: controlledQuery,
    defaultQuery: { includeActive: true, includeHistorical: false },
    buildHref: pathname ? (next) => motoCatalogHref(pathname, next) : undefined,
    navigate,
  });

  const range = React.useMemo(() => (motos ?? []).filter(Boolean), [motos]);
  const articles = relatedArticles ?? [];
  const total = articlesTotal ?? articles.length;
  const onSaleCount = range.filter((moto) => moto.active).length;

  const sections = [
    ...(range.length > 0
      ? [
          {
            id: BRAND_SECTION_IDS.models,
            label: m.brands.models,
            count: onSaleCount || range.length,
          },
        ]
      : []),
    ...(articles.length > 0
      ? [
          {
            id: BRAND_SECTION_IDS.articles,
            label: m.nav.articulos,
            count: total,
          },
        ]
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
      <BrandHeader company={company} />
      {range.length > 0 ? (
        <BrandModelsSection
          id={BRAND_SECTION_IDS.models}
          motos={range}
          query={query}
          onPatchQuery={patchQuery}
          popularityByMotoId={popularityByMotoId}
        />
      ) : null}
      {articles.length > 0 ? (
        <BrandArticlesSection
          id={BRAND_SECTION_IDS.articles}
          brand={company.name}
          articles={articles}
          total={total}
          allHref={articleCatalogHref(ARTICLES_PATH, {
            marcas: [slugify(company.name)],
          })}
        />
      ) : null}
    </BrowseLayout>
  );
}
