"use client";

import * as React from "react";
import {
  useUi,
  useUiMessages,
} from "../../../../../contexts/UiProvider/UiProvider.js";
import { useCatalogQueryNavigation } from "../../../../../hooks/useCatalogQueryNavigation.js";
import { formatMessage } from "../../../../../messages/merge.js";
import {
  articleCatalogHref,
  clearArticleCatalogQuery,
  hasActiveArticleFilters,
  serializeArticleCatalogQuery,
} from "../../../../../utils/catalog/searchParams.js";
import { MenuSubmenu } from "../../../../shared/molecules/navigation/MenuSubmenu/MenuSubmenu.js";
import { mapFacetSelectOptions } from "../../../molecules/catalog/facetSelect.js";
import { CatalogFilterBar } from "../CatalogFilterBar/CatalogFilterBar.js";
import {
  catalogFacetLabels,
  hiddenFacetFields,
} from "../CatalogFilterBar/CatalogFilterBar.utils.js";
import type { ArticleCatalogFilterBarProps } from "./ArticleCatalogFilterBar.type.js";
import {
  motoBrandIndex,
  patchArticleQuery,
} from "./ArticleCatalogFilterBar.utils.js";

/** Article facets (brand, class and type of moto, moto) on the shared catalog filter shell. */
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
  const motoBrandById = React.useMemo(() => motoBrandIndex(facets), [facets]);
  const { interactive, apply, clear } = useCatalogQueryNavigation({
    query,
    onQueryChange,
    pathname,
    navigate,
    toHref: articleCatalogHref,
    emptyQuery: clearArticleCatalogQuery,
    patch: (q, p) => patchArticleQuery(q, p, motoBrandById),
  });
  const labels = catalogFacetLabels(m);

  return (
    <CatalogFilterBar
      embedded={embedded}
      hiddenForm={
        !interactive && pathname
          ? {
              action: pathname,
              fields: hiddenFacetFields(serializeArticleCatalogQuery(query)),
            }
          : undefined
      }
      onClear={hasActiveArticleFilters(query) ? clear : undefined}
      summary={
        variant === "full"
          ? formatMessage(m.catalog.resultCount, { count: facets.resultCount })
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
          onChange={(marcas) =>
            apply({ marcas: Array.isArray(marcas) ? marcas : undefined })
          }
        />
      ) : null}
      {facets.clasesMoto.length > 0 ? (
        <MenuSubmenu
          id="clasesMoto"
          label={m.catalog.facetMotoClass}
          options={mapFacetSelectOptions(facets.clasesMoto, {
            showIcons: true,
            iconVariant: "plain",
          })}
          value={query.clasesMoto}
          multiple
          labels={labels}
          onChange={(clasesMoto) =>
            apply({
              clasesMoto: Array.isArray(clasesMoto) ? clasesMoto : undefined,
            })
          }
        />
      ) : null}
      {facets.tiposMoto.length > 0 ? (
        <MenuSubmenu
          id="tiposMoto"
          label={m.catalog.facetMotoType}
          options={mapFacetSelectOptions(facets.tiposMoto, {
            showIcons: true,
            iconVariant: "plain",
          })}
          value={query.tiposMoto}
          multiple
          searchable
          labels={labels}
          onChange={(tiposMoto) =>
            apply({
              tiposMoto: Array.isArray(tiposMoto) ? tiposMoto : undefined,
            })
          }
        />
      ) : null}
      {facets.motos.length > 0 ? (
        <MenuSubmenu
          id="motos"
          label={m.catalog.facetMoto}
          // Count of articles beside each moto; its brand stays for pruning.
          options={mapFacetSelectOptions(
            facets.motos.map((o) => ({ ...o, meta: undefined })),
          )}
          value={query.motos}
          multiple
          searchable
          labels={labels}
          onChange={(motos) =>
            apply({ motos: Array.isArray(motos) ? motos : undefined })
          }
        />
      ) : null}
    </CatalogFilterBar>
  );
}
