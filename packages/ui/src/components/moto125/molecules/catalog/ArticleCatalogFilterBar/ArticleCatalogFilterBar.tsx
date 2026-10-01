"use client";

import * as React from "react";
import { useUi, useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";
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
import { IconFacetMenu } from "../IconFacetMenu/IconFacetMenu.js";
import { CatalogFilterShell } from "../../../../generic/molecules/forms/CatalogFilterShell/CatalogFilterShell.js";
import { CatalogFilterClear } from "../../../../generic/molecules/forms/CatalogFilterClear/CatalogFilterClear.js";
import { CatalogFilterField } from "../../../../generic/molecules/forms/CatalogFilterField/CatalogFilterField.js";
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
    <CatalogFilterShell embedded={embedded} aria-label={m.catalog.filtersAria}>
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
          <CatalogFilterField label={m.catalog.facetArticleType}>
            <IconFacetMenu
              label={m.catalog.facetArticleType}
              options={facets.tipos}
              selected={query.tipos}
              placement={menuPlacement}
              fullWidth
              onChange={(tipos) => apply({ tipos })}
            />
          </CatalogFilterField>
        ) : null}
        {facets.marcas.length > 0 ? (
          <CatalogFilterField label={m.catalog.facetMarca}>
            <IconFacetMenu
              label={m.catalog.facetMarca}
              options={facets.marcas}
              selected={query.marcas}
              placement={menuPlacement}
              searchable
              fullWidth
              showIcons
              iconVariant="plain"
              onChange={(marcas) => apply({ marcas })}
            />
          </CatalogFilterField>
        ) : null}
        {hasMarcas && facets.motos.length > 0 ? (
          <CatalogFilterField label={m.catalog.facetMoto}>
            <IconFacetMenu
              label={m.catalog.facetMoto}
              options={facets.motos}
              selected={query.motos}
              placement={menuPlacement}
              fullWidth
              onChange={(motos) => apply({ motos })}
            />
          </CatalogFilterField>
        ) : null}

        {hasActiveArticleFilters(query) ? (
          <CatalogFilterClear type="button" onClick={navigateClear}>
            {m.catalog.clearFilters}
          </CatalogFilterClear>
        ) : null}

        {variant === "full" && !embedded ? (
          <Text component="p" variant="caption" opacity="muted" mb="none">
            {formatMessage(m.catalog.resultCount, { count: facets.resultCount })}
          </Text>
        ) : null}
      </Stack>
    </CatalogFilterShell>
  );
}
