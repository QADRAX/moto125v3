import type {
  ArticleCatalogQuery,
  ArticleFacetOptions,
  SearchTab,
} from "../../../../../utils/catalog/types.js";
import {
  articleCatalogHref,
  catalogHref,
} from "../../../../../utils/catalog/searchParams.js";

export function searchTabHref(
  formAction: string,
  q: string,
  tab: SearchTab,
  extra?: Record<string, string | undefined>,
): string {
  return catalogHref(formAction, {
    q: q || undefined,
    tab: tab === "articulos" ? undefined : tab,
    ...extra,
  });
}

export type ActiveSearchFilter = {
  key: string;
  label: string;
  /** Query without this filter. */
  next: ArticleCatalogQuery;
};

/** Removable chips for the brands, types and models narrowing the article results. */
export function activeSearchFilters(
  query: ArticleCatalogQuery,
  facets: ArticleFacetOptions | undefined,
): ActiveSearchFilter[] {
  const labelOf = (
    options: { value: string; label: string }[] | undefined,
    value: string,
  ) => options?.find((o) => o.value === value)?.label ?? value;

  return [
    ...(query.marcas ?? []).map((value) => ({
      key: `marca:${value}`,
      label: labelOf(facets?.marcas, value),
      // The models of that brand go with it.
      next: {
        ...query,
        marcas: query.marcas?.filter((v) => v !== value),
        motos: query.motos?.filter(
          (id) => facets?.motos.find((o) => o.value === id)?.meta !== value,
        ),
      },
    })),
    ...(query.clasesMoto ?? []).map((value) => ({
      key: `claseMoto:${value}`,
      label: labelOf(facets?.clasesMoto, value),
      next: {
        ...query,
        clasesMoto: query.clasesMoto?.filter((v) => v !== value),
      },
    })),
    ...(query.tiposMoto ?? []).map((value) => ({
      key: `tipoMoto:${value}`,
      label: labelOf(facets?.tiposMoto, value),
      next: {
        ...query,
        tiposMoto: query.tiposMoto?.filter((v) => v !== value),
      },
    })),
    ...(query.motos ?? []).map((value) => ({
      key: `moto:${value}`,
      label: labelOf(facets?.motos, value),
      next: { ...query, motos: query.motos?.filter((v) => v !== value) },
    })),
  ];
}

/** Article results URL for a text plus filters. */
export function searchArticlesHref(
  formAction: string,
  q: string,
  query: ArticleCatalogQuery,
  extra?: Record<string, string | undefined>,
): string {
  return articleCatalogHref(
    formAction,
    { ...query, q: q || undefined },
    undefined,
    extra,
  );
}
