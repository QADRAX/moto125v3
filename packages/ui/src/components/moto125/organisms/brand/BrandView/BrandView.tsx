"use client";

import * as React from "react";
import { CatalogBrowseLayout } from "../../catalog/CatalogBrowseLayout/CatalogBrowseLayout.js";
import { BrandMotoSections } from "../../../molecules/brand/BrandMotoSections/BrandMotoSections.js";
import { MotoCatalogFilterBar } from "../../../molecules/catalog/MotoCatalogFilterBar/MotoCatalogFilterBar.js";
import { SortMenu } from "../../../molecules/catalog/SortMenu/SortMenu.js";
import { ViewMenu } from "../../../molecules/catalog/ViewMenu/ViewMenu.js";
import { RelatedArticlesList } from "../../../molecules/article/RelatedArticlesList/RelatedArticlesList.js";
import {
  useUi,
  useUiMessages,
} from "../../../../../contexts/UiProvider/UiProvider.js";
import { formatMessage } from "../../../../../messages/merge.js";
import { buildMotoFacetOptions } from "../../../../../utils/catalog/facets.js";
import { buildCatalogIconIndex } from "../../../../../utils/catalog/catalogIcons.js";
import {
  asMotoSort,
  brandDetailGroupOptions,
  brandDetailViewOptions,
  countMotoFiltersBadge,
  motoCatalogHref,
  motoSortOptions,
  normalizeCatalogView,
} from "../../../../../utils/catalog/index.js";
import { mediaUrl } from "../../../../../utils/mediaUrl.js";
import type { MotoCatalogQuery } from "../../../../../utils/catalog/types.js";
import type { BrandViewProps } from "./BrandView.type.js";

/**
 * Brand catalog page: sticky browse chrome + moto grids.
 * Compact brand identity lives in the dock (logo + one-line info).
 */
export function BrandView({
  company,
  breadcrumbs,
  relatedArticles,
  motos,
  motoTypes,
  defaultActiveOnly = true,
  pathname,
  query: controlledQuery,
  facets: controlledFacets,
  popularityByMotoId,
}: BrandViewProps) {
  const m = useUiMessages();
  const { navigate } = useUi();
  const [internalQuery, setInternalQuery] = React.useState<MotoCatalogQuery>({
    includeActive: defaultActiveOnly,
    includeHistorical: !defaultActiveOnly,
    activeOnly: defaultActiveOnly,
  });

  const isControlled = controlledQuery !== undefined;
  const interactive = !isControlled;
  const query = isControlled ? controlledQuery! : internalQuery;
  const setQuery = setInternalQuery;

  const patchQuery = React.useCallback(
    (patch: Partial<MotoCatalogQuery>) => {
      if (interactive) {
        setQuery({ ...query, ...patch });
        return;
      }
      if (pathname) {
        navigate(motoCatalogHref(pathname, query, patch));
      }
    },
    [interactive, setQuery, query, pathname, navigate],
  );

  const universe = React.useMemo(() => (motos ?? []).filter(Boolean), [motos]);

  const facets = React.useMemo(() => {
    if (controlledFacets) return controlledFacets;
    const icons = buildCatalogIconIndex({
      companies: [company],
      motoTypes: [
        ...(motoTypes ?? []),
        ...universe.map((x) => x.motoType).filter(Boolean),
      ] as NonNullable<(typeof universe)[0]["motoType"]>[],
      motoClasses: universe
        .map((x) => x.motoType?.motoClass)
        .filter(Boolean) as NonNullable<
        NonNullable<(typeof universe)[0]["motoType"]>["motoClass"]
      >[],
    });
    return buildMotoFacetOptions(universe, query, icons);
  }, [controlledFacets, company, motoTypes, universe, query]);

  const filterBarProps = {
    query,
    facets,
    onQueryChange: interactive ? setQuery : undefined,
    pathname: interactive ? undefined : pathname,
    showMarca: false as const,
    showTipo: true as const,
    embedded: true as const,
  };

  const viewMode = normalizeCatalogView(query.view);
  const groupValue = query.group === "type" ? "type" : "none";
  const brandCaption =
    company.description?.trim() || company.url?.trim() || null;

  return (
    <CatalogBrowseLayout
      breadcrumbs={breadcrumbs}
      title={company.name}
      titleAppearance="brand"
      brandIdentity={{
        logoUrl: mediaUrl(company.image?.url),
        description: brandCaption,
        url: company.url,
      }}
      summary={formatMessage(m.catalog.resultCountActive, {
        count: facets.resultCount,
      })}
      filters={
        <MotoCatalogFilterBar
          {...filterBarProps}
          variant="facets"
          menuPlacement="bottom"
        />
      }
      filtersBadge={countMotoFiltersBadge(query)}
      sort={
        <SortMenu
          label={m.catalog.sortToggle}
          value={asMotoSort(query.sort ?? "default")}
          options={motoSortOptions(m.catalog)}
          defaultValue="default"
          onChange={(value) => patchQuery({ sort: asMotoSort(value) })}
        />
      }
      view={
        <ViewMenu
          label={m.catalog.viewToggle}
          value={viewMode}
          options={brandDetailViewOptions(m.catalog)}
          defaultValue="grid-3"
          onChange={(value) =>
            patchQuery({ view: normalizeCatalogView(value) })
          }
          layoutSectionLabel={m.catalog.viewLayoutSection}
          secondary={{
            value: groupValue,
            options: brandDetailGroupOptions(m.catalog),
            defaultValue: "none",
            sectionLabel: m.catalog.viewGroupSection,
            onChange: (value) =>
              patchQuery({
                group: value === "type" ? "type" : undefined,
              }),
          }}
        />
      }
    >
      <BrandMotoSections
        motos={motos}
        motoTypes={motoTypes}
        defaultActiveOnly={defaultActiveOnly}
        embedded
        enableFilters={false}
        pathname={pathname}
        query={query}
        facets={facets}
        onQueryChange={interactive ? setQuery : undefined}
        viewMode={viewMode}
        groupByType={query.group === "type"}
        popularityByMotoId={popularityByMotoId}
      />
      <RelatedArticlesList articles={relatedArticles} />
    </CatalogBrowseLayout>
  );
}
