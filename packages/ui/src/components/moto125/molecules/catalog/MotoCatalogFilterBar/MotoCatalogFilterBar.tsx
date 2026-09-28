"use client";

import * as React from "react";
import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";
import { formatMessage } from "../../../../../messages/merge.js";
import type {
  MotoCatalogQuery,
  MotoFacetOptions,
} from "../../../../../utils/catalog/types.js";
import {
  clearMotoCatalogQuery,
  hasActiveMotoFilters,
  motoCatalogHref,
  serializeMotoCatalogQuery,
  toggleFacetValue,
} from "../../../../../utils/catalog/searchParams.js";
import {
  priceBucketToRange,
  priceRangeToBucket,
} from "../../../../../utils/catalog/facets.js";
import { resolveQueryAvailability } from "../../../../../utils/catalog/resolveAvailability.js";
import { resolveQueryPowertrain } from "../../../../../utils/catalog/filterMotos.js";
import { powertrainLabel } from "../../../../../utils/catalog/powertrain.js";
import { FilterSearchField } from "../../../../generic/molecules/forms/FilterSearchField/FilterSearchField.js";
import type { FilterSearchChip } from "../../../../generic/molecules/forms/FilterSearchField/FilterSearchField.js";
import { IconFacetMenu } from "../../../../generic/molecules/forms/IconFacetMenu/IconFacetMenu.js";
import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Stack } from "../../../../generic/atoms/layout/Stack/Stack.js";
import { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import { useUi } from "../../../../../contexts/UiProvider/UiProvider.js";
import { cn } from "../../../../../utils/cn.js";

export type MotoCatalogFilterBarProps = {
  query: MotoCatalogQuery;
  facets: MotoFacetOptions;
  showMarca?: boolean;
  showTipo?: boolean;
  onQueryChange?: (query: MotoCatalogQuery) => void;
  pathname?: string;
  extraParams?: Record<string, string | undefined>;
  className?: string;
};

function patchQuery(
  query: MotoCatalogQuery,
  patch: Partial<MotoCatalogQuery>,
): MotoCatalogQuery {
  const next = { ...query, ...patch };
  const avail = resolveQueryAvailability(next);
  next.activeOnly = avail.includeActive && !avail.includeHistorical;
  return next;
}

function toggleBtnClass(on: boolean): string {
  return cn(
    "inline-flex h-9 items-center rounded-lg border px-2 text-xs font-medium",
    on
      ? "border-[var(--color-primary)] bg-[var(--color-primary)]/10 text-[var(--color-primary)]"
      : "border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-heading)]",
  );
}

/** Compact mobile-friendly moto catalog filters (chips-in-input + icon menus). */
export function MotoCatalogFilterBar({
  query,
  facets,
  showMarca = true,
  showTipo = false,
  onQueryChange,
  pathname = "",
  extraParams,
  className,
}: MotoCatalogFilterBarProps) {
  const m = useUiMessages();
  const { Link, navigate } = useUi();
  const interactive = Boolean(onQueryChange);
  const avail = resolveQueryAvailability(query);
  const powertrain = resolveQueryPowertrain(query) ?? [];

  const [draftQ, setDraftQ] = React.useState(query.q ?? "");
  React.useEffect(() => {
    setDraftQ(query.q ?? "");
  }, [query.q]);

  const apply = (patch: Partial<MotoCatalogQuery>) => {
    if (interactive) {
      onQueryChange?.(patchQuery(query, patch));
      return;
    }
    if (pathname) {
      navigate(
        motoCatalogHref(
          pathname,
          patchQuery(query, patch),
          undefined,
          extraParams,
        ),
      );
    }
  };

  const navigateClear = () => {
    if (interactive) {
      onQueryChange?.(clearMotoCatalogQuery());
      return;
    }
    if (pathname) {
      navigate(
        motoCatalogHref(pathname, clearMotoCatalogQuery(), undefined, {
          ...extraParams,
        }),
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
  for (const v of query.tipos ?? []) {
    const opt = facets.tipos.find((o) => o.value === v);
    chips.push({
      key: `tipo-${v}`,
      label: opt?.label ?? v,
      iconUrl: opt?.iconUrl,
      onRemove: () => apply({ tipos: toggleFacetValue(query.tipos, v) }),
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
  if (query.yearMin != null || query.yearMax != null) {
    const label =
      query.yearMin != null &&
      query.yearMax != null &&
      query.yearMin === query.yearMax
        ? String(query.yearMin)
        : query.yearMin != null && query.yearMax != null
          ? `${query.yearMin}–${query.yearMax}`
          : query.yearMin != null
            ? `≥${query.yearMin}`
            : `≤${query.yearMax}`;
    chips.push({
      key: "year",
      label,
      onRemove: () => apply({ yearMin: undefined, yearMax: undefined }),
    });
  }
  const priceBucket = priceRangeToBucket(query.priceMin, query.priceMax);
  if (priceBucket) {
    const opt = facets.prices.find((o) => o.value === priceBucket);
    chips.push({
      key: "price",
      label: opt?.label ?? priceBucket,
      onRemove: () => apply({ priceMin: undefined, priceMax: undefined }),
    });
  }

  const summary = formatMessage(m.catalog.resultCountActive, {
    count: facets.resultCount,
    active: facets.activeCount,
  });

  const yearSelected =
    query.yearMin != null &&
    query.yearMax != null &&
    query.yearMin === query.yearMax
      ? [String(query.yearMin)]
      : query.yearMin != null
        ? [String(query.yearMin)]
        : [];

  const serialized = serializeMotoCatalogQuery(query);
  const { q: _q, ...restHidden } = serialized;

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
          {Object.entries({ ...restHidden, ...extraParams }).map(([k, v]) =>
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
          placeholder={m.catalog.searchModelsBrands}
          ariaLabel={m.catalog.searchModelsBrands}
          onClearAll={
            hasActiveMotoFilters(query) || query.q || draftQ
              ? () => {
                  if ((interactive ? query.q : draftQ) && chips.length === 0) {
                    apply({ q: undefined });
                  } else {
                    navigateClear();
                  }
                }
              : undefined
          }
          clearAllLabel={m.catalog.clearAll}
        />

        <div className="flex flex-wrap items-center gap-1.5">
          {interactive ? (
            <button
              type="button"
              onClick={() => apply({ includeActive: !avail.includeActive })}
              className={toggleBtnClass(avail.includeActive)}
            >
              {m.catalog.activeOnly}
            </button>
          ) : (
            <Link
              href={motoCatalogHref(
                pathname,
                query,
                { includeActive: !avail.includeActive },
                extraParams,
              )}
              className={cn(toggleBtnClass(avail.includeActive), "no-underline")}
            >
              {m.catalog.activeOnly}
            </Link>
          )}
          {facets.inactiveCount > 0 || avail.includeHistorical ? (
            interactive ? (
              <button
                type="button"
                onClick={() =>
                  apply({ includeHistorical: !avail.includeHistorical })
                }
                className={toggleBtnClass(avail.includeHistorical)}
              >
                {m.catalog.historicalFilter}
              </button>
            ) : (
              <Link
                href={motoCatalogHref(
                  pathname,
                  query,
                  { includeHistorical: !avail.includeHistorical },
                  extraParams,
                )}
                className={cn(
                  toggleBtnClass(avail.includeHistorical),
                  "no-underline",
                )}
              >
                {m.catalog.historicalFilter}
              </Link>
            )
          ) : null}
          {showMarca && facets.marcas.length > 0 ? (
            <IconFacetMenu
              label={m.catalog.facetMarca}
              options={facets.marcas}
              selected={query.marcas}
              onChange={(marcas) => apply({ marcas })}
            />
          ) : null}
          {showTipo && facets.tipos.length > 0 ? (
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
                apply({
                  powertrain: vals,
                  normativa: undefined,
                  engineType: undefined,
                })
              }
            />
          ) : null}
          {facets.years.length > 0 ? (
            <IconFacetMenu
              label={m.catalog.facetYear}
              options={facets.years}
              selected={yearSelected}
              single
              onChange={(vals) => {
                const y = vals?.[0] ? Number(vals[0]) : undefined;
                apply(
                  y != null
                    ? { yearMin: y, yearMax: y }
                    : { yearMin: undefined, yearMax: undefined },
                );
              }}
            />
          ) : null}
          {facets.prices.length > 0 ? (
            <IconFacetMenu
              label={m.catalog.facetPrice}
              options={facets.prices}
              selected={priceBucket ? [priceBucket] : []}
              single
              onChange={(vals) => {
                const bucket = vals?.[0];
                apply(
                  bucket
                    ? priceBucketToRange(bucket)
                    : { priceMin: undefined, priceMax: undefined },
                );
              }}
            />
          ) : null}
        </div>

        <Text component="p" variant="caption" opacity="muted" mb="none">
          {summary}
        </Text>
      </Stack>
    </Box>
  );
}
