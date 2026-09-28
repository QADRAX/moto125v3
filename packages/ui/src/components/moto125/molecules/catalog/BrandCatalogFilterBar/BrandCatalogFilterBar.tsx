"use client";

import * as React from "react";
import { useUi, useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";
import { formatMessage } from "../../../../../messages/merge.js";
import type {
  BrandCatalogQuery,
  BrandFacetOptions,
} from "../../../../../utils/catalog/types.js";
import {
  clearBrandCatalogQuery,
  hasActiveBrandFilters,
} from "../../../../../utils/catalog/brandCatalog.js";
import { legacyToPowertrain, powertrainLabel } from "../../../../../utils/catalog/powertrain.js";
import {
  brandCatalogHref,
  toggleFacetValue,
} from "../../../../../utils/catalog/searchParams.js";
import { FilterSearchField } from "../../../../generic/molecules/forms/FilterSearchField/FilterSearchField.js";
import type { FilterSearchChip } from "../../../../generic/molecules/forms/FilterSearchField/FilterSearchField.js";
import { IconFacetMenu } from "../../../../generic/molecules/forms/IconFacetMenu/IconFacetMenu.js";
import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Stack } from "../../../../generic/atoms/layout/Stack/Stack.js";
import { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import { cn } from "../../../../../utils/cn.js";

export type BrandCatalogFilterBarProps = {
  query: BrandCatalogQuery;
  facets: BrandFacetOptions;
  onQueryChange?: (query: BrandCatalogQuery) => void;
  pathname?: string;
  className?: string;
};

function patch(
  query: BrandCatalogQuery,
  next: Partial<BrandCatalogQuery>,
): BrandCatalogQuery {
  return { ...query, ...next };
}

function toggleBtnClass(on: boolean): string {
  return cn(
    "inline-flex h-9 items-center rounded-lg border px-2 text-xs font-medium",
    on
      ? "border-[var(--color-primary)] bg-[var(--color-primary)]/10 text-[var(--color-primary)]"
      : "border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-heading)]",
  );
}

/** Compact filters for the brands index. */
export function BrandCatalogFilterBar({
  query,
  facets,
  onQueryChange,
  pathname = "",
  className,
}: BrandCatalogFilterBarProps) {
  const m = useUiMessages();
  const { navigate } = useUi();
  const interactive = Boolean(onQueryChange);
  const withActive =
    query.withActiveMotos === undefined &&
    query.includeHistorical === undefined
      ? true
      : query.withActiveMotos === true;
  const withHistorical = query.includeHistorical === true;
  const powertrain =
    query.powertrain ?? legacyToPowertrain({ engineType: query.engineType }) ?? [];

  const [draftQ, setDraftQ] = React.useState(query.q ?? "");
  React.useEffect(() => {
    setDraftQ(query.q ?? "");
  }, [query.q]);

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

  const chips: FilterSearchChip[] = [];
  for (const v of query.tipos ?? []) {
    const opt = facets.tipos.find((o) => o.value === v);
    chips.push({
      key: `tipo-${v}`,
      label: opt?.label ?? v,
      iconUrl: opt?.iconUrl,
      onRemove: () => apply({ tipos: toggleFacetValue(query.tipos, v) }),
    });
  }
  for (const v of query.clases ?? []) {
    const opt = facets.clases.find((o) => o.value === v);
    chips.push({
      key: `clase-${v}`,
      label: opt?.label ?? v,
      iconUrl: opt?.iconUrl,
      onRemove: () => apply({ clases: toggleFacetValue(query.clases, v) }),
    });
  }
  for (const v of powertrain) {
    const opt = facets.powertrain.find((o) => o.value === v);
    chips.push({
      key: `pt-${v}`,
      label: opt?.label ?? powertrainLabel(v),
      powertrainValue: v,
      onRemove: () =>
        apply({
          powertrain: toggleFacetValue(powertrain, v),
          engineType: undefined,
        }),
    });
  }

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
      <Stack gap="sm">
        <FilterSearchField
          value={interactive ? (query.q ?? "") : draftQ}
          onChange={(q) => {
            if (interactive) apply({ q: q || undefined });
            else setDraftQ(q);
          }}
          onSubmit={(q) => apply({ q: q.trim() || undefined })}
          chips={chips}
          placeholder={m.catalog.searchBrands}
          ariaLabel={m.catalog.searchBrands}
          onClearAll={
            hasActiveBrandFilters(query) || draftQ
              ? navigateClear
              : undefined
          }
          clearAllLabel={m.catalog.clearAll}
        />

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => apply({ withActiveMotos: !withActive })}
            className={toggleBtnClass(withActive)}
          >
            {m.catalog.activeOnly}
          </button>
          <button
            type="button"
            onClick={() => apply({ includeHistorical: !withHistorical })}
            className={toggleBtnClass(withHistorical)}
          >
            {m.catalog.historicalFilter}
          </button>
          {facets.clases.length > 0 ? (
            <IconFacetMenu
              label={m.catalog.facetClase}
              options={facets.clases}
              selected={query.clases}
              onChange={(clases) => apply({ clases })}
            />
          ) : null}
          {facets.tipos.length > 0 ? (
            <IconFacetMenu
              label={m.catalog.facetTipo}
              options={facets.tipos}
              selected={query.tipos}
              onChange={(tipos) => apply({ tipos })}
            />
          ) : null}
          {facets.powertrain.length > 0 ? (
            <IconFacetMenu
              label={m.catalog.facetEngine}
              options={facets.powertrain}
              selected={powertrain}
              powertrainIcons
              onChange={(vals) =>
                apply({ powertrain: vals, engineType: undefined })
              }
            />
          ) : null}
        </div>

        <Text component="p" variant="caption" opacity="muted" mb="none">
          {formatMessage(m.catalog.resultCountBrands, {
            count: facets.resultCount,
          })}
        </Text>
      </Stack>
    </Box>
  );
}
