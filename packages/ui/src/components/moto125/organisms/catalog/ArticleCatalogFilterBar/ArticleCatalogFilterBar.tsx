"use client";

import * as React from "react";
import {
  useUi,
  useUiMessages,
} from "../../../../../contexts/UiProvider/UiProvider.js";
import { formatMessage } from "../../../../../messages/merge.js";
import type {
  ArticleCatalogQuery,
  ArticleFacetOptions,
} from "../../../../../utils/catalog/types.js";
import {
  articleCatalogHref,
  clearArticleCatalogQuery,
  hasActiveArticleFilters,
  serializeArticleCatalogQuery,
} from "../../../../../utils/catalog/searchParams.js";
import { Select } from "../../../../generic/molecules/forms/Select/Select.js";
import { facetTriggerStart, mapFacetSelectOptions } from "../../../molecules/catalog/facetSelect.js";
import { FilterBarPanel } from "../../../molecules/catalog/FilterBarPanel/FilterBarPanel.js";
import { MOTO125_FILTER_STICKY_TOP } from "../../../molecules/catalog/FilterBarPanel/FilterBarPanel.constants.js";
import { FilterField } from "../../../molecules/catalog/FilterField/FilterField.js";
import { FilterClearButton } from "../../../molecules/catalog/FilterClearButton/FilterClearButton.js";
import { Form } from "../../../../generic/atoms/layout/Form/Form.js";
import { Stack } from "../../../../generic/atoms/layout/Stack/Stack.js";
import { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import { VisuallyHidden } from "../../../../generic/atoms/typography/VisuallyHidden/VisuallyHidden.js";

/** @deprecated `search` treated as facets (no text filter). */
export type ArticleCatalogFilterBarVariant = "full" | "search" | "facets";

export type ArticleCatalogFilterBarProps = {
  query: ArticleCatalogQuery;
  facets: ArticleFacetOptions;
  showTipo?: boolean;
  onQueryChange?: (query: ArticleCatalogQuery) => void;
  pathname?: string;
  embedded?: boolean;
  variant?: ArticleCatalogFilterBarVariant;
  /** Dropdown opens above (`top`) or below (`bottom`, default). */
  menuPlacement?: "top" | "bottom";
};

function patchQuery(
  query: ArticleCatalogQuery,
  patch: Partial<ArticleCatalogQuery>,
  motoBrandById: Map<string, string | undefined>,
): ArticleCatalogQuery {
  const next: ArticleCatalogQuery = { ...query, ...patch };
  if ("marcas" in patch) {
    if (!next.marcas?.length) {
      next.motos = undefined;
    } else if (next.motos?.length) {
      const kept = next.motos.filter((id) => {
        const brand = motoBrandById.get(id);
        return brand != null && next.marcas!.includes(brand);
      });
      next.motos = kept.length ? kept : undefined;
    }
  }
  return next;
}

/** Compact article facet controls (no free-text search). */
export function ArticleCatalogFilterBar({
  query,
  facets,
  showTipo = true,
  onQueryChange,
  pathname = "",
  embedded = false,
  variant = "full",
  menuPlacement = "bottom",
}: ArticleCatalogFilterBarProps) {
  const m = useUiMessages();
  const { navigate } = useUi();
  const interactive = Boolean(onQueryChange);
  const hasMarcas = (query.marcas?.length ?? 0) > 0;
  const motoBrandById = React.useMemo(
    () => new Map(facets.motos.map((o) => [o.value, o.meta] as const)),
    [facets.motos],
  );

  const apply = (patch: Partial<ArticleCatalogQuery>) => {
    const next = patchQuery(query, patch, motoBrandById);
    if (interactive) {
      onQueryChange?.(next);
      return;
    }
    if (pathname) {
      navigate(articleCatalogHref(pathname, next));
    }
  };

  const navigateClear = () => {
    if (interactive) {
      onQueryChange?.(clearArticleCatalogQuery());
      return;
    }
    if (pathname) {
      navigate(articleCatalogHref(pathname, clearArticleCatalogQuery()));
    }
  };

  const serialized = serializeArticleCatalogQuery(query);
  const { q: _q, ...hiddenFields } = serialized;

  return (
    <FilterBarPanel
      {...(embedded
        ? { embedded: true as const }
        : { stickyTop: MOTO125_FILTER_STICKY_TOP })}
      aria-label={m.catalog.filtersAria}
    >
      {" "}
      {!interactive && pathname ? (
        <VisuallyHidden aria-hidden>
          <Form action={pathname} method="get">
            {Object.entries(hiddenFields).map(([k, v]) =>
              v ? <input key={k} type="hidden" name={k} value={v} /> : null,
            )}
          </Form>
        </VisuallyHidden>
      ) : null}
      <Stack gap="sm">
        {showTipo && facets.tipos.length > 0 ? (
          <FilterField label={m.catalog.facetArticleType}>
            <Select
              label={m.catalog.facetArticleType}
              options={mapFacetSelectOptions(facets.tipos)}
              value={query.tipos}
              multiple
              fullWidth
              triggerLayout="full"
              placement={menuPlacement}
              labels={{
                openAria: m.catalog.openFacet,
                selectedCount: m.catalog.selectedCount,
              }}
              onChange={(tipos) =>
                apply({
                  tipos: Array.isArray(tipos) ? tipos : undefined,
                })
              }
            />
          </FilterField>
        ) : null}
        {facets.marcas.length > 0 ? (
          <FilterField label={m.catalog.facetMarca}>
            <Select
              label={m.catalog.facetMarca}
              options={mapFacetSelectOptions(facets.marcas, {
                showIcons: true,
                iconVariant: "plain",
              })}
              value={query.marcas}
              multiple
              searchable
              fullWidth
              triggerLayout="full"
              placement={menuPlacement}
              labels={{
                openAria: m.catalog.openFacet,
                selectedCount: m.catalog.selectedCount,
                searchPlaceholder: m.catalog.facetSearchPlaceholder,
                searchEmpty: m.catalog.facetSearchEmpty,
              }}
              renderTriggerStart={() =>
                facetTriggerStart(facets.marcas, query.marcas, {
                  showIcons: true,
                  iconVariant: "plain",
                })
              }
              onChange={(marcas) =>
                apply({
                  marcas: Array.isArray(marcas) ? marcas : undefined,
                })
              }
            />
          </FilterField>
        ) : null}
        {hasMarcas && facets.motos.length > 0 ? (
          <FilterField label={m.catalog.facetMoto}>
            <Select
              label={m.catalog.facetMoto}
              options={mapFacetSelectOptions(facets.motos)}
              value={query.motos}
              multiple
              fullWidth
              triggerLayout="full"
              placement={menuPlacement}
              labels={{
                openAria: m.catalog.openFacet,
                selectedCount: m.catalog.selectedCount,
              }}
              onChange={(motos) =>
                apply({
                  motos: Array.isArray(motos) ? motos : undefined,
                })
              }
            />
          </FilterField>
        ) : null}

        {hasActiveArticleFilters(query) ? (
          <FilterClearButton type="button" onClick={navigateClear}>
            {m.catalog.clearFilters}
          </FilterClearButton>
        ) : null}

        {variant === "full" && !embedded ? (
          <Text component="p" variant="caption" opacity="muted" mb="none">
            {formatMessage(m.catalog.resultCount, {
              count: facets.resultCount,
            })}
          </Text>
        ) : null}
      </Stack>
    </FilterBarPanel>
  );
}
