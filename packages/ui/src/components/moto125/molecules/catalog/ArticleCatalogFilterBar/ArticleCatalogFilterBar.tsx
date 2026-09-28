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
  toggleFacetValue,
} from "../../../../../utils/catalog/searchParams.js";
import { FilterSearchField } from "../../../../generic/molecules/forms/FilterSearchField/FilterSearchField.js";
import type { FilterSearchChip } from "../../../../generic/molecules/forms/FilterSearchField/FilterSearchField.js";
import { IconFacetMenu } from "../../../../generic/molecules/forms/IconFacetMenu/IconFacetMenu.js";
import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Stack } from "../../../../generic/atoms/layout/Stack/Stack.js";
import { Text } from "../../../../generic/atoms/typography/Text/Text.js";

export type ArticleCatalogFilterBarProps = {
  query: ArticleCatalogQuery;
  facets: ArticleFacetOptions;
  showTipo?: boolean;
  onQueryChange?: (query: ArticleCatalogQuery) => void;
  pathname?: string;
  className?: string;
};

function patchQuery(
  query: ArticleCatalogQuery,
  patch: Partial<ArticleCatalogQuery>,
): ArticleCatalogQuery {
  return { ...query, ...patch };
}

/** Compact article list filters (interactive or URL). */
export function ArticleCatalogFilterBar({
  query,
  facets,
  showTipo = true,
  onQueryChange,
  pathname = "",
  className,
}: ArticleCatalogFilterBarProps) {
  const m = useUiMessages();
  const { navigate } = useUi();
  const interactive = Boolean(onQueryChange);

  const [draftQ, setDraftQ] = React.useState(query.q ?? "");
  React.useEffect(() => {
    setDraftQ(query.q ?? "");
  }, [query.q]);

  const apply = (patch: Partial<ArticleCatalogQuery>) => {
    if (interactive) {
      onQueryChange?.(patchQuery(query, patch));
      return;
    }
    if (pathname) {
      navigate(articleCatalogHref(pathname, query, patch));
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

  const chips: FilterSearchChip[] = [];
  for (const v of query.tipos ?? []) {
    const opt = facets.tipos.find((o) => o.value === v);
    chips.push({
      key: `tipo-${v}`,
      label: opt?.label ?? v,
      onRemove: () => apply({ tipos: toggleFacetValue(query.tipos, v) }),
    });
  }
  for (const v of query.marcas ?? []) {
    const opt = facets.marcas.find((o) => o.value === v);
    chips.push({
      key: `marca-${v}`,
      label: opt?.label ?? v,
      iconUrl: opt?.iconUrl,
      onRemove: () => apply({ marcas: toggleFacetValue(query.marcas, v) }),
    });
  }
  for (const v of query.motos ?? []) {
    const opt = facets.motos.find((o) => o.value === v);
    chips.push({
      key: `moto-${v}`,
      label: opt?.label ?? v,
      onRemove: () => apply({ motos: toggleFacetValue(query.motos, v) }),
    });
  }
  for (const v of query.tags ?? []) {
    chips.push({
      key: `tag-${v}`,
      label: v,
      onRemove: () => apply({ tags: toggleFacetValue(query.tags, v) }),
    });
  }

  const serialized = serializeArticleCatalogQuery(query);
  const { q: _q, ...hiddenFields } = serialized;

  return (
    <Box
      className={className}
      mb="md"
      position="sticky"
      border="default"
      rounded="lg"
      bg="surface"
      p="sm"
      style={{ top: "0.5rem", zIndex: 20 }}
      aria-label={m.catalog.filtersAria}
    >
      {!interactive && pathname ? (
        <form action={pathname} method="get" className="sr-only" aria-hidden>
          {Object.entries(hiddenFields).map(([k, v]) =>
            v ? <input key={k} type="hidden" name={k} value={v} /> : null,
          )}
        </form>
      ) : null}

      <Stack gap="sm">
        <FilterSearchField
          value={interactive ? (query.q ?? "") : draftQ}
          onChange={(q) => {
            if (interactive) apply({ q: q || undefined });
            else setDraftQ(q);
          }}
          onSubmit={(q) => apply({ q: q.trim() || undefined })}
          chips={chips}
          placeholder={m.catalog.searchArticles}
          ariaLabel={m.catalog.searchArticles}
          onClearAll={
            hasActiveArticleFilters(query) || draftQ
              ? navigateClear
              : undefined
          }
          clearAllLabel={m.catalog.clearAll}
        />

        <div className="flex flex-wrap items-center gap-1.5">
          {showTipo && facets.tipos.length > 0 ? (
            <IconFacetMenu
              label={m.catalog.facetArticleType}
              options={facets.tipos}
              selected={query.tipos}
              onChange={(tipos) => apply({ tipos })}
            />
          ) : null}
          {facets.marcas.length > 0 ? (
            <IconFacetMenu
              label={m.catalog.facetMarca}
              options={facets.marcas}
              selected={query.marcas}
              onChange={(marcas) => apply({ marcas })}
            />
          ) : null}
          {facets.motos.length > 0 ? (
            <IconFacetMenu
              label={m.catalog.facetMoto}
              options={facets.motos}
              selected={query.motos}
              onChange={(motos) => apply({ motos })}
            />
          ) : null}
          {facets.tags.length > 0 ? (
            <IconFacetMenu
              label={m.catalog.facetTag}
              options={facets.tags}
              selected={query.tags}
              onChange={(tags) => apply({ tags })}
            />
          ) : null}
        </div>

        <Text component="p" variant="caption" opacity="muted" mb="none">
          {formatMessage(m.catalog.resultCount, { count: facets.resultCount })}
        </Text>
      </Stack>
    </Box>
  );
}
