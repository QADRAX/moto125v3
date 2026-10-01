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
import { FilterMenu } from "../../../../generic/molecules/forms/FilterMenu/FilterMenu.js";
import { MenuSubmenu } from "../../../../generic/molecules/navigation/MenuSubmenu/MenuSubmenu.js";
import { MenuOption } from "../../../../generic/atoms/navigation/MenuOption/MenuOption.js";
import { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import { mapFacetSelectOptions } from "../../../molecules/catalog/facetSelect.js";
import { FilterBarPanel } from "../../../molecules/catalog/FilterBarPanel/FilterBarPanel.js";
import { MOTO125_FILTER_STICKY_TOP } from "../../../molecules/catalog/FilterBarPanel/FilterBarPanel.constants.js";
import { Form } from "../../../../generic/atoms/layout/Form/Form.js";
import { VisuallyHidden } from "../../../../generic/atoms/typography/VisuallyHidden/VisuallyHidden.js";

/** @deprecated `search` treated as facets (no text filter). */
export type ArticleCatalogFilterBarVariant = "full" | "search" | "facets";

export type ArticleCatalogFilterBarProps = {
  query: ArticleCatalogQuery;
  facets: ArticleFacetOptions;
  onQueryChange?: (query: ArticleCatalogQuery) => void;
  pathname?: string;
  embedded?: boolean;
  variant?: ArticleCatalogFilterBarVariant;
  /** @deprecated Unused — submenu placement is owned by MenuSubmenu. */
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

/** Compact article facet controls as nested MenuSubmenu items. */
export function ArticleCatalogFilterBar({
  query,
  facets,
  onQueryChange,
  pathname = "",
  embedded = false,
  variant = "full",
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

  const facetLabels = {
    searchPlaceholder: m.catalog.facetSearchPlaceholder,
    searchEmpty: m.catalog.facetSearchEmpty,
    selectedCount: m.catalog.selectedCount,
    back: m.common.close,
  };

  const body = (
    <>
      {!interactive && pathname ? (
        <VisuallyHidden aria-hidden>
          <Form action={pathname} method="get">
            {Object.entries(hiddenFields).map(([k, v]) =>
              v ? <input key={k} type="hidden" name={k} value={v} /> : null,
            )}
          </Form>
        </VisuallyHidden>
      ) : null}
      {facets.marcas.length > 0 ? (
        <MenuSubmenu
          id="marcas"
          label={m.catalog.facetMarca}
          options={mapFacetSelectOptions(facets.marcas, {
            showIcons: true,
            iconVariant: "plain",
          })}
          value={query.marcas}
          multiple
          searchable
          labels={facetLabels}
          onChange={(marcas) =>
            apply({
              marcas: Array.isArray(marcas) ? marcas : undefined,
            })
          }
        />
      ) : null}
      {hasMarcas && facets.motos.length > 0 ? (
        <MenuSubmenu
          id="motos"
          label={m.catalog.facetMoto}
          options={mapFacetSelectOptions(facets.motos)}
          value={query.motos}
          multiple
          labels={facetLabels}
          onChange={(motos) =>
            apply({
              motos: Array.isArray(motos) ? motos : undefined,
            })
          }
        />
      ) : null}
      {hasActiveArticleFilters(query) ? (
        <MenuOption density="compact" onClick={navigateClear}>
          <Text
            component="span"
            variant="label"
            weight="medium"
            truncate
            grow
            minWidthZero
            tone="inherit"
          >
            {m.catalog.clearFilters}
          </Text>
        </MenuOption>
      ) : null}
      {variant === "full" && !embedded ? (
        <Text
          component="div"
          variant="caption"
          opacity="muted"
          px="md"
          py="sm"
          mb="none"
          role="presentation"
        >
          {formatMessage(m.catalog.resultCount, {
            count: facets.resultCount,
          })}
        </Text>
      ) : null}
    </>
  );

  if (embedded) {
    return (
      <FilterBarPanel embedded aria-label={m.catalog.filtersAria}>
        {body}
      </FilterBarPanel>
    );
  }

  return (
    <FilterBarPanel
      stickyTop={MOTO125_FILTER_STICKY_TOP}
      aria-label={m.catalog.filtersAria}
    >
      <FilterMenu label={m.catalog.filtersToggle}>{body}</FilterMenu>
    </FilterBarPanel>
  );
}
