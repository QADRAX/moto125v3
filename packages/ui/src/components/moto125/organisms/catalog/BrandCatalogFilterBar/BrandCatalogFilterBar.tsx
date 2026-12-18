"use client";

import {
  useUi,
  useUiMessages,
} from "../../../../../contexts/UiProvider/UiProvider.js";
import { useCatalogQueryNavigation } from "../../../../../hooks/useCatalogQueryNavigation.js";
import { formatMessage } from "../../../../../messages/merge.js";
import {
  clearBrandCatalogQuery,
  hasActiveBrandFilters,
} from "../../../../../utils/catalog/brandCatalog.js";
import { legacyToPowertrain } from "../../../../../utils/catalog/powertrain.js";
import { brandCatalogHref } from "../../../../../utils/catalog/searchParams.js";
import { MenuSubmenu } from "../../../../shared/molecules/navigation/MenuSubmenu/MenuSubmenu.js";
import { mapFacetSelectOptions } from "../../../molecules/catalog/facetSelect.js";
import { CatalogFilterBar } from "../CatalogFilterBar/CatalogFilterBar.js";
import {
  catalogFacetLabels,
  multiValue,
} from "../CatalogFilterBar/CatalogFilterBar.utils.js";
import type { BrandCatalogFilterBarProps } from "./BrandCatalogFilterBar.type.js";

/** Brand facets (clase, tipo, motor) on the shared catalog filter shell. */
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
  const { apply, clear } = useCatalogQueryNavigation({
    query,
    onQueryChange,
    pathname,
    navigate,
    toHref: brandCatalogHref,
    emptyQuery: clearBrandCatalogQuery,
  });
  const histOn = query.includeHistorical === true;
  const labels = catalogFacetLabels(m);

  return (
    <CatalogFilterBar
      embedded={embedded}
      discontinuedToggle={
        facets.historicalOnlyCount > 0 || histOn
          ? {
              checked: histOn,
              onToggle: () =>
                apply({ withActiveMotos: true, includeHistorical: !histOn }),
            }
          : undefined
      }
      onClear={hasActiveBrandFilters(query) ? clear : undefined}
      summary={
        variant === "full"
          ? formatMessage(m.catalog.resultCountBrands, {
              count: facets.resultCount,
            })
          : undefined
      }
    >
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
          labels={labels}
          onChange={(vals) => apply({ clases: multiValue(vals) })}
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
          value={
            query.powertrain ??
            legacyToPowertrain({ engineType: query.engineType }) ??
            []
          }
          multiple
          labels={labels}
          onChange={(vals) =>
            apply({ powertrain: multiValue(vals), engineType: undefined })
          }
        />
      ) : null}
    </CatalogFilterBar>
  );
}
