"use client";

import * as React from "react";
import {
  useUi,
  useUiMessages,
} from "../../../../../contexts/UiProvider/UiProvider.js";
import { formatMessage } from "../../../../../messages/merge.js";
import type {
  TaxonomyNavFacetOptions,
  TaxonomyNavQuery,
} from "../../../../../utils/catalog/types.js";
import {
  clearTaxonomyNavQuery,
  hasActiveTaxonomyNavFilters,
} from "../../../../../utils/catalog/taxonomyNav.js";
import { resolveQueryPowertrain } from "../../../../../utils/catalog/filterMotos.js";
import { motoCatalogHref } from "../../../../../utils/catalog/searchParams.js";
import { taxonomyAsMotoQuery } from "../../../../../utils/catalog/taxonomyNav.js";
import { FilterMenu } from "../../../../generic/molecules/forms/FilterMenu/FilterMenu.js";
import { MenuSubmenu } from "../../../../generic/molecules/navigation/MenuSubmenu/MenuSubmenu.js";
import { MenuOption } from "../../../../generic/atoms/navigation/MenuOption/MenuOption.js";
import { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import { mapFacetSelectOptions } from "../../../molecules/catalog/facetSelect.js";
import { FilterBarPanel } from "../../../molecules/catalog/FilterBarPanel/FilterBarPanel.js";
import { MOTO125_FILTER_STICKY_TOP } from "../../../molecules/catalog/FilterBarPanel/FilterBarPanel.constants.js";

/** @deprecated `search` treated as facets (no text filter). */
export type TaxonomyNavFilterBarVariant = "full" | "search" | "facets";

export type TaxonomyNavFilterBarProps = {
  query: TaxonomyNavQuery;
  facets: TaxonomyNavFacetOptions;
  optionCount: number;
  onQueryChange?: (query: TaxonomyNavQuery) => void;
  pathname?: string;
  embedded?: boolean;
  variant?: TaxonomyNavFilterBarVariant;
  /** @deprecated Unused — submenu placement is owned by MenuSubmenu. */
  menuPlacement?: "top" | "bottom";
};

/** Compact taxonomy nav facets as nested MenuSubmenu items. */
export function TaxonomyNavFilterBar({
  query,
  facets,
  optionCount,
  onQueryChange,
  pathname = "",
  embedded = false,
  variant = "full",
}: TaxonomyNavFilterBarProps) {
  const m = useUiMessages();
  const { navigate } = useUi();
  const interactive = Boolean(onQueryChange);
  const includeHistorical = query.includeHistorical === true;
  const histOn = includeHistorical;
  const powertrain = resolveQueryPowertrain(query) ?? [];

  const apply = (patch: Partial<TaxonomyNavQuery>) => {
    const next = { ...query, ...patch };
    if (interactive) {
      onQueryChange?.(next);
      return;
    }
    if (pathname) {
      navigate(motoCatalogHref(pathname, taxonomyAsMotoQuery(next)));
    }
  };

  const navigateClear = () => {
    if (interactive) {
      onQueryChange?.(clearTaxonomyNavQuery());
      return;
    }
    if (pathname) {
      navigate(
        motoCatalogHref(pathname, taxonomyAsMotoQuery(clearTaxonomyNavQuery())),
      );
    }
  };

  const facetLabels = {
    searchPlaceholder: m.catalog.facetSearchPlaceholder,
    searchEmpty: m.catalog.facetSearchEmpty,
    selectedCount: m.catalog.selectedCount,
    back: m.common.close,
  };

  const body = (
    <>
      <MenuOption
        selected={histOn}
        density="compact"
        onClick={() =>
          apply({
            includeActive: true,
            includeHistorical: !histOn,
          })
        }
      >
        <Text
          component="span"
          variant="meta"
          shrink={0}
          opacity={histOn ? "full" : "none"}
          aria-hidden
        >
          ✓
        </Text>
        <Text
          component="span"
          variant="label"
          weight="medium"
          truncate
          grow
          minWidthZero
          tone="inherit"
        >
          {m.catalog.showDiscontinued}
        </Text>
      </MenuOption>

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
      {facets.powertrain.length > 0 ? (
        <MenuSubmenu
          id="powertrain"
          label={m.catalog.facetEngine}
          options={mapFacetSelectOptions(facets.powertrain, {
            powertrainIcons: true,
          })}
          value={powertrain}
          multiple
          labels={facetLabels}
          onChange={(vals) =>
            apply({
              powertrain: Array.isArray(vals) ? vals : undefined,
              normativa: undefined,
              engineType: undefined,
            })
          }
        />
      ) : null}

      {hasActiveTaxonomyNavFilters(query) ? (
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
          {formatMessage(m.catalog.resultCountTaxonomy, {
            count: optionCount,
            motos: facets.resultCount,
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
