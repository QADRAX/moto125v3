"use client";

import {
  useUi,
  useUiMessages,
} from "../../../../../contexts/UiProvider/UiProvider.js";
import { useCatalogQueryNavigation } from "../../../../../hooks/useCatalogQueryNavigation.js";
import { formatMessage } from "../../../../../messages/merge.js";
import { priceRangeToBucket } from "../../../../../utils/catalog/facets.js";
import { resolveQueryPowertrain } from "../../../../../utils/catalog/filterMotos.js";
import { resolveQueryAvailability } from "../../../../../utils/catalog/resolveAvailability.js";
import {
  clearMotoCatalogQuery,
  hasActiveMotoFilters,
  motoCatalogHref,
  serializeMotoCatalogQuery,
} from "../../../../../utils/catalog/searchParams.js";
import { MenuSubmenu } from "../../../../shared/molecules/navigation/MenuSubmenu/MenuSubmenu.js";
import { mapFacetSelectOptions } from "../../../molecules/catalog/facetSelect.js";
import { CatalogFilterBar } from "../CatalogFilterBar/CatalogFilterBar.js";
import {
  catalogFacetLabels,
  hiddenFacetFields,
  multiValue,
} from "../CatalogFilterBar/CatalogFilterBar.utils.js";
import type { MotoCatalogFilterBarProps } from "./MotoCatalogFilterBar.type.js";
import {
  patchMotoQuery,
  pricePatch,
  selectedYear,
  yearPatch,
} from "./MotoCatalogFilterBar.utils.js";

/** Moto facets (marca, tipo, motor, año, precio) on the shared catalog filter shell. */
export function MotoCatalogFilterBar({
  query,
  facets,
  showMarca = true,
  showTipo = false,
  onQueryChange,
  pathname = "",
  extraParams,
  embedded = false,
  variant = "full",
}: MotoCatalogFilterBarProps) {
  const m = useUiMessages();
  const { navigate } = useUi();
  const { interactive, apply, clear } = useCatalogQueryNavigation({
    query,
    onQueryChange,
    pathname,
    navigate,
    toHref: (path, q) => motoCatalogHref(path, q, undefined, extraParams),
    emptyQuery: clearMotoCatalogQuery,
    patch: patchMotoQuery,
  });
  const avail = resolveQueryAvailability(query);
  const labels = catalogFacetLabels(m);

  return (
    <CatalogFilterBar
      embedded={embedded}
      hiddenForm={
        !interactive && pathname
          ? {
              action: pathname,
              fields: hiddenFacetFields(
                serializeMotoCatalogQuery(query),
                extraParams,
              ),
            }
          : undefined
      }
      discontinuedToggle={
        facets.inactiveCount > 0 || avail.includeHistorical
          ? {
              checked: avail.includeHistorical,
              onToggle: () =>
                apply({
                  includeActive: true,
                  includeHistorical: !avail.includeHistorical,
                }),
            }
          : undefined
      }
      onClear={hasActiveMotoFilters(query) ? clear : undefined}
      summary={
        variant === "full"
          ? formatMessage(m.catalog.resultCountActive, {
              count: facets.resultCount,
            })
          : undefined
      }
    >
      {showMarca && facets.marcas.length > 0 ? (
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
          labels={labels}
          onChange={(vals) => apply({ marcas: multiValue(vals) })}
        />
      ) : null}
      {showTipo && facets.tipos.length > 0 ? (
        <MenuSubmenu
          id="tipos"
          label={m.catalog.facetTipo}
          options={mapFacetSelectOptions(facets.tipos, {
            showIcons: true,
            iconVariant: "plain",
          })}
          value={query.tipos}
          multiple
          labels={labels}
          onChange={(vals) => apply({ tipos: multiValue(vals) })}
        />
      ) : null}
      {facets.powertrain.length > 0 ? (
        <MenuSubmenu
          id="powertrain"
          label={m.catalog.facetEngine}
          options={mapFacetSelectOptions(facets.powertrain, {
            powertrainIcons: true,
          })}
          value={resolveQueryPowertrain(query) ?? []}
          multiple
          labels={labels}
          onChange={(vals) =>
            apply({
              powertrain: multiValue(vals),
              normativa: undefined,
              engineType: undefined,
            })
          }
        />
      ) : null}
      {facets.years.length > 0 ? (
        <MenuSubmenu
          id="year"
          label={m.catalog.facetYear}
          options={mapFacetSelectOptions(facets.years)}
          value={selectedYear(query)}
          labels={labels}
          onChange={(vals) => apply(yearPatch(vals))}
        />
      ) : null}
      {facets.prices.length > 0 ? (
        <MenuSubmenu
          id="price"
          label={m.catalog.facetPrice}
          options={mapFacetSelectOptions(facets.prices)}
          value={priceRangeToBucket(query.priceMin, query.priceMax)}
          labels={labels}
          onChange={(vals) => apply(pricePatch(vals))}
        />
      ) : null}
    </CatalogFilterBar>
  );
}
