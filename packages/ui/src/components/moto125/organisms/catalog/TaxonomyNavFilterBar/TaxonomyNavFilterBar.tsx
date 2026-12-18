"use client";

import {
  useUi,
  useUiMessages,
} from "../../../../../contexts/UiProvider/UiProvider.js";
import { useCatalogQueryNavigation } from "../../../../../hooks/useCatalogQueryNavigation.js";
import { formatMessage } from "../../../../../messages/merge.js";
import { resolveQueryPowertrain } from "../../../../../utils/catalog/filterMotos.js";
import { motoCatalogHref } from "../../../../../utils/catalog/searchParams.js";
import {
  clearTaxonomyNavQuery,
  hasActiveTaxonomyNavFilters,
  taxonomyAsMotoQuery,
} from "../../../../../utils/catalog/taxonomyNav.js";
import { MenuSubmenu } from "../../../../shared/molecules/navigation/MenuSubmenu/MenuSubmenu.js";
import { mapFacetSelectOptions } from "../../../molecules/catalog/facetSelect.js";
import { CatalogFilterBar } from "../CatalogFilterBar/CatalogFilterBar.js";
import {
  catalogFacetLabels,
  multiValue,
} from "../CatalogFilterBar/CatalogFilterBar.utils.js";
import type { TaxonomyNavFilterBarProps } from "./TaxonomyNavFilterBar.type.js";

/** Taxonomy nav facets (marca, motor) on the shared catalog filter shell. */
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
  const { apply, clear } = useCatalogQueryNavigation({
    query,
    onQueryChange,
    pathname,
    navigate,
    toHref: (path, q) => motoCatalogHref(path, taxonomyAsMotoQuery(q)),
    emptyQuery: clearTaxonomyNavQuery,
  });
  const histOn = query.includeHistorical === true;
  const labels = catalogFacetLabels(m);

  return (
    <CatalogFilterBar
      embedded={embedded}
      discontinuedToggle={{
        checked: histOn,
        onToggle: () => apply({ includeActive: true, includeHistorical: !histOn }),
      }}
      onClear={hasActiveTaxonomyNavFilters(query) ? clear : undefined}
      summary={
        variant === "full"
          ? formatMessage(m.catalog.resultCountTaxonomy, {
              count: optionCount,
              motos: facets.resultCount,
            })
          : undefined
      }
    >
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
          labels={labels}
          onChange={(vals) => apply({ marcas: multiValue(vals) })}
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
    </CatalogFilterBar>
  );
}
