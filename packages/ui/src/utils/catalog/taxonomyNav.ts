import type { Moto, MotoClass, MotoType } from "@moto125/domain-types";
import type {
  FacetOption,
  MotoCatalogQuery,
  TaxonomyNavFacetOptions,
  TaxonomyNavQuery,
} from "./types.js";
import { filterMotos } from "./filterMotos.js";
import { catalogSlug, normalizeSearchText } from "./normalize.js";
import { mediaUrl } from "../mediaUrl.js";
import {
  comparePowertrainValues,
  powertrainLabel,
  powertrainValueForMoto,
} from "./powertrain.js";
import { enrichFacetIcons, type CatalogIconIndex } from "./catalogIcons.js";

/** Map taxonomy nav query → moto catalog query for URL hrefs / shared facets. */
export function taxonomyAsMotoQuery(q: TaxonomyNavQuery): MotoCatalogQuery {
  return {
    q: q.q,
    includeActive: q.includeActive,
    includeHistorical: q.includeHistorical,
    activeOnly: q.includeActive !== false && q.includeHistorical !== true,
    marcas: q.marcas,
    powertrain: q.powertrain,
    engineType: q.engineType,
    normativa: q.normativa,
    view: q.view,
  };
}

function bump(
  map: Map<string, FacetOption>,
  value: string,
  label: string,
  iconUrl?: string,
): void {
  if (!value) return;
  const existing = map.get(value);
  if (existing) {
    existing.count += 1;
    if (!existing.iconUrl && iconUrl) existing.iconUrl = iconUrl;
  } else {
    map.set(value, { value, label, count: 1, iconUrl });
  }
}

function sorted(map: Map<string, FacetOption>): FacetOption[] {
  return Array.from(map.values()).sort((a, b) =>
    a.label.localeCompare(b.label, "es", { sensitivity: "base" }),
  );
}

/** Motos matching taxonomy nav query. */
export function filterMotosForTaxonomyNav(
  motos: readonly Moto[] | null | undefined,
  query: TaxonomyNavQuery,
): Moto[] {
  return filterMotos(motos, {
    q: query.q,
    includeActive: query.includeActive,
    includeHistorical: query.includeHistorical,
    marcas: query.marcas,
    powertrain: query.powertrain,
    engineType: query.engineType,
    normativa: query.normativa,
  });
}

export function filterMotoClasses(
  classes: readonly MotoClass[],
  motos: readonly Moto[],
  query: TaxonomyNavQuery,
): Array<MotoClass & { matchCount: number }> {
  const matched = filterMotosForTaxonomyNav(motos, query);
  const counts = new Map<string, number>();
  for (const m of matched) {
    const id = m.motoType?.motoClass?.documentId;
    if (!id) continue;
    counts.set(id, (counts.get(id) ?? 0) + 1);
  }
  const nq = normalizeSearchText(query.q ?? "");
  return classes
    .map((c) => ({ ...c, matchCount: counts.get(c.documentId) ?? 0 }))
    .filter((c) => {
      if (c.matchCount === 0) return false;
      if (!nq) return true;
      return normalizeSearchText(c.name).includes(nq);
    });
}

export function filterMotoTypes(
  types: readonly MotoType[],
  motos: readonly Moto[],
  query: TaxonomyNavQuery,
): Array<MotoType & { matchCount: number }> {
  const matched = filterMotosForTaxonomyNav(motos, query);
  const counts = new Map<string, number>();
  for (const m of matched) {
    const id = m.motoType?.documentId;
    if (!id) continue;
    counts.set(id, (counts.get(id) ?? 0) + 1);
  }
  const nq = normalizeSearchText(query.q ?? "");
  return types
    .map((t) => ({ ...t, matchCount: counts.get(t.documentId) ?? 0 }))
    .filter((t) => {
      if (t.matchCount === 0) return false;
      if (!nq) return true;
      const label = t.fullName ?? t.name ?? "";
      return normalizeSearchText(label).includes(nq);
    });
}

export function buildTaxonomyNavFacets(
  motos: readonly Moto[],
  query: TaxonomyNavQuery,
  icons?: CatalogIconIndex,
): TaxonomyNavFacetOptions {
  const marcas = new Map<string, FacetOption>();
  const powertrain = new Map<string, FacetOption>();

  const hasMarcas = Boolean(query.marcas?.length);
  const hasPowertrain = Boolean(
    query.powertrain?.length ||
      query.engineType?.length ||
      query.normativa?.length,
  );

  const base = (omit: "marcas" | "powertrain"): TaxonomyNavQuery => {
    const next = { ...query };
    if (omit === "marcas") next.marcas = undefined;
    if (omit === "powertrain") {
      next.powertrain = undefined;
      next.engineType = undefined;
      next.normativa = undefined;
    }
    return next;
  };

  // When no facet filters are active, one pass fills counts + facet options.
  const matched = filterMotosForTaxonomyNav(motos, query);
  if (!hasMarcas && !hasPowertrain) {
    for (const m of matched) {
      const name = m.company?.name;
      if (name) {
        bump(
          marcas,
          catalogSlug(name),
          name,
          mediaUrl(m.company?.image?.url) ?? undefined,
        );
      }
      const value = powertrainValueForMoto(m);
      if (value) bump(powertrain, value, powertrainLabel(value));
    }
  } else {
    for (const m of hasMarcas
      ? filterMotosForTaxonomyNav(motos, base("marcas"))
      : matched) {
      const name = m.company?.name;
      if (name) {
        bump(
          marcas,
          catalogSlug(name),
          name,
          mediaUrl(m.company?.image?.url) ?? undefined,
        );
      }
    }
    for (const m of hasPowertrain
      ? filterMotosForTaxonomyNav(motos, base("powertrain"))
      : matched) {
      const value = powertrainValueForMoto(m);
      if (value) bump(powertrain, value, powertrainLabel(value));
    }
  }

  const result: TaxonomyNavFacetOptions = {
    marcas: sorted(marcas),
    powertrain: Array.from(powertrain.values()).sort((a, b) =>
      comparePowertrainValues(a.value, b.value),
    ),
    engineType: [],
    normativa: [],
    resultCount: matched.length,
  };
  if (icons) enrichFacetIcons(result, icons);
  return result;
}

export function clearTaxonomyNavQuery(): TaxonomyNavQuery {
  return { includeActive: true, includeHistorical: false };
}

export function hasActiveTaxonomyNavFilters(query: TaxonomyNavQuery): boolean {
  const bothOff =
    query.includeActive === false && query.includeHistorical !== true;
  const includeHistorical = query.includeHistorical === true;
  return Boolean(
    query.q ||
      query.marcas?.length ||
      query.powertrain?.length ||
      query.engineType?.length ||
      query.normativa?.length ||
      bothOff ||
      includeHistorical,
  );
}
