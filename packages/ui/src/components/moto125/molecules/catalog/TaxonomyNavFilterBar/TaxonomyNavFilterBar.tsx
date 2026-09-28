"use client";

import * as React from "react";
import { useUi, useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";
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
import { powertrainLabel } from "../../../../../utils/catalog/powertrain.js";
import {
  motoCatalogHref,
  toggleFacetValue,
} from "../../../../../utils/catalog/searchParams.js";
import type { MotoCatalogQuery } from "../../../../../utils/catalog/types.js";
import { FilterSearchField } from "../../../../generic/molecules/forms/FilterSearchField/FilterSearchField.js";
import type { FilterSearchChip } from "../../../../generic/molecules/forms/FilterSearchField/FilterSearchField.js";
import { IconFacetMenu } from "../../../../generic/molecules/forms/IconFacetMenu/IconFacetMenu.js";
import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Stack } from "../../../../generic/atoms/layout/Stack/Stack.js";
import { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import { cn } from "../../../../../utils/cn.js";

export type TaxonomyNavFilterBarProps = {
  query: TaxonomyNavQuery;
  facets: TaxonomyNavFacetOptions;
  optionCount: number;
  /** Interactive mode. Omit (with `pathname`) for URL navigation. */
  onQueryChange?: (query: TaxonomyNavQuery) => void;
  /** URL mode: navigate via moto catalog query params. */
  pathname?: string;
  className?: string;
};

function taxonomyAsMotoQuery(q: TaxonomyNavQuery): MotoCatalogQuery {
  return {
    q: q.q,
    includeActive: q.includeActive,
    includeHistorical: q.includeHistorical,
    activeOnly: q.includeActive !== false && q.includeHistorical !== true,
    marcas: q.marcas,
    powertrain: q.powertrain,
    engineType: q.engineType,
    normativa: q.normativa,
  };
}

function toggleBtnClass(on: boolean): string {
  return cn(
    "inline-flex h-9 items-center rounded-lg border px-2 text-xs font-medium",
    on
      ? "border-[var(--color-primary)] bg-[var(--color-primary)]/10 text-[var(--color-primary)]"
      : "border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-heading)]",
  );
}

/** Shared compact filters for Motos clases / tipos navigation. */
export function TaxonomyNavFilterBar({
  query,
  facets,
  optionCount,
  onQueryChange,
  pathname = "",
  className,
}: TaxonomyNavFilterBarProps) {
  const m = useUiMessages();
  const { navigate } = useUi();
  const interactive = Boolean(onQueryChange);
  const includeActive = query.includeActive === true;
  const includeHistorical = query.includeHistorical === true;
  const activeOn =
    query.includeActive === undefined && query.includeHistorical === undefined
      ? true
      : includeActive;
  const histOn = includeHistorical;
  const powertrain = resolveQueryPowertrain(query) ?? [];

  const [draftQ, setDraftQ] = React.useState(query.q ?? "");
  React.useEffect(() => {
    setDraftQ(query.q ?? "");
  }, [query.q]);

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

  const chips: FilterSearchChip[] = [];
  for (const v of query.marcas ?? []) {
    const opt = facets.marcas.find((o) => o.value === v);
    chips.push({
      key: `marca-${v}`,
      label: opt?.label ?? v,
      iconUrl: opt?.iconUrl,
      onRemove: () => apply({ marcas: toggleFacetValue(query.marcas, v) }),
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
          normativa: undefined,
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
          placeholder={m.catalog.searchTaxonomy}
          ariaLabel={m.catalog.searchTaxonomy}
          onClearAll={
            hasActiveTaxonomyNavFilters(query) || draftQ
              ? navigateClear
              : undefined
          }
          clearAllLabel={m.catalog.clearAll}
        />

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() =>
              apply({
                includeActive: !activeOn,
                includeHistorical: histOn,
              })
            }
            className={toggleBtnClass(activeOn)}
          >
            {m.catalog.activeOnly}
          </button>
          <button
            type="button"
            onClick={() => apply({ includeHistorical: !histOn })}
            className={toggleBtnClass(histOn)}
          >
            {m.catalog.historicalFilter}
          </button>
          {facets.marcas.length > 0 ? (
            <IconFacetMenu
              label={m.catalog.facetMarca}
              options={facets.marcas}
              selected={query.marcas}
              onChange={(marcas) => apply({ marcas })}
            />
          ) : null}
          {facets.powertrain.length > 0 ? (
            <IconFacetMenu
              label={m.catalog.facetEngine}
              options={facets.powertrain}
              selected={powertrain}
              powertrainIcons
              onChange={(vals) =>
                apply({
                  powertrain: vals,
                  normativa: undefined,
                  engineType: undefined,
                })
              }
            />
          ) : null}
        </div>

        <Text component="p" variant="caption" opacity="muted" mb="none">
          {formatMessage(m.catalog.resultCountTaxonomy, {
            count: optionCount,
            motos: facets.resultCount,
          })}
        </Text>
      </Stack>
    </Box>
  );
}
