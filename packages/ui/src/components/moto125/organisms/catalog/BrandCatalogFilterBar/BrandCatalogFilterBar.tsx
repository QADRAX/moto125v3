"use client";

import * as React from "react";
import {
  useUi,
  useUiMessages,
} from "../../../../../contexts/UiProvider/UiProvider.js";
import { formatMessage } from "../../../../../messages/merge.js";
import type {
  BrandCatalogQuery,
  BrandFacetOptions,
} from "../../../../../utils/catalog/types.js";
import {
  clearBrandCatalogQuery,
  hasActiveBrandFilters,
} from "../../../../../utils/catalog/brandCatalog.js";
import { legacyToPowertrain } from "../../../../../utils/catalog/powertrain.js";
import { brandCatalogHref } from "../../../../../utils/catalog/searchParams.js";
import { FilterMenu } from "../../../../generic/molecules/forms/FilterMenu/FilterMenu.js";
import { MenuSubmenu } from "../../../../generic/molecules/navigation/MenuSubmenu/MenuSubmenu.js";
import { MenuOption } from "../../../../generic/atoms/navigation/MenuOption/MenuOption.js";
import { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import { mapFacetSelectOptions } from "../../../molecules/catalog/facetSelect.js";
import { FilterBarPanel } from "../../../molecules/catalog/FilterBarPanel/FilterBarPanel.js";
import { MOTO125_FILTER_STICKY_TOP } from "../../../molecules/catalog/FilterBarPanel/FilterBarPanel.constants.js";

/** @deprecated `search` treated as facets (no text filter). */
export type BrandCatalogFilterBarVariant = "full" | "search" | "facets";

export type BrandCatalogFilterBarProps = {
  query: BrandCatalogQuery;
  facets: BrandFacetOptions;
  onQueryChange?: (query: BrandCatalogQuery) => void;
  pathname?: string;
  embedded?: boolean;
  variant?: BrandCatalogFilterBarVariant;
  /** @deprecated Unused — submenu placement is owned by MenuSubmenu. */
  menuPlacement?: "top" | "bottom";
};

function patch(
  query: BrandCatalogQuery,
  next: Partial<BrandCatalogQuery>,
): BrandCatalogQuery {
  return { ...query, ...next };
}

/** Compact brand catalog facet controls as nested MenuSubmenu items. */
export function BrandCatalogFilterBar({
  query,
  facets,
  onQueryChange,
  pathname = "",
  embedded = false,
  variant = "full",
}: BrandCatalogFilterBarProps) {
  const m = useUiMessages();
  const { navigate } = useUi();
  const interactive = Boolean(onQueryChange);
  const powertrain =
    query.powertrain ??
    legacyToPowertrain({ engineType: query.engineType }) ??
    [];
  const histOn = query.includeHistorical === true;

  const apply = (next: Partial<BrandCatalogQuery>) => {
    const updated = patch(query, next);
    if (interactive) {
      onQueryChange?.(updated);
      return;
    }
    if (pathname) {
      navigate(brandCatalogHref(pathname, updated));
    }
  };

  const navigateClear = () => {
    if (interactive) {
      onQueryChange?.(clearBrandCatalogQuery());
      return;
    }
    if (pathname) {
      navigate(brandCatalogHref(pathname, clearBrandCatalogQuery()));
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
      {facets.historicalOnlyCount > 0 || histOn ? (
        <MenuOption
          selected={histOn}
          density="compact"
          onClick={() =>
            apply({
              withActiveMotos: true,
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
      ) : null}

      {facets.clases.length > 0 ? (
        <MenuSubmenu
          id="clases"
          label={m.catalog.facetClase}
          options={mapFacetSelectOptions(facets.clases, {
            showIcons: true,
            iconVariant: "plain",
          })}
          value={query.clases}
          multiple
          labels={facetLabels}
          onChange={(clases) =>
            apply({
              clases: Array.isArray(clases) ? clases : undefined,
            })
          }
        />
      ) : null}
      {facets.tipos.length > 0 ? (
        <MenuSubmenu
          id="tipos"
          label={m.catalog.facetTipo}
          options={mapFacetSelectOptions(facets.tipos, {
            showIcons: true,
            iconVariant: "plain",
          })}
          value={query.tipos}
          multiple
          labels={facetLabels}
          onChange={(tipos) =>
            apply({
              tipos: Array.isArray(tipos) ? tipos : undefined,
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
              engineType: undefined,
            })
          }
        />
      ) : null}

      {hasActiveBrandFilters(query) ? (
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
          {formatMessage(m.catalog.resultCountBrands, {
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
