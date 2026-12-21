import type { Article, Moto } from "@moto125/domain-types";
import type {
  ArticleFacetOptions,
  FacetOption,
  MotoCatalogQuery,
  MotoFacetOptions,
  ArticleCatalogQuery,
} from "./types.js";
import { catalogSlug } from "./normalize.js";
import { filterMotos } from "./filterMotos.js";
import { filterArticles } from "./filterArticles.js";
import { mediaUrl } from "../mediaUrl.js";
import {
  comparePowertrainValues,
  powertrainLabel,
  powertrainValueForMoto,
} from "./powertrain.js";
import { enrichFacetIcons, type CatalogIconIndex } from "./catalogIcons.js";

function bump(
  map: Map<string, FacetOption>,
  value: string,
  label: string,
  iconUrl?: string | null,
  meta?: string,
): void {
  if (!value) return;
  const existing = map.get(value);
  if (existing) {
    existing.count += 1;
    if (!existing.iconUrl && iconUrl) existing.iconUrl = iconUrl;
    if (!existing.meta && meta) existing.meta = meta;
  } else {
    map.set(value, {
      value,
      label,
      count: 1,
      iconUrl: iconUrl || undefined,
      meta,
    });
  }
}

function toSortedOptions(map: Map<string, FacetOption>): FacetOption[] {
  return Array.from(map.values()).sort((a, b) =>
    a.label.localeCompare(b.label, "es", { sensitivity: "base" }),
  );
}

function resolveIcon(url?: string | null): string | undefined {
  return mediaUrl(url) ?? undefined;
}

/** Fixed price buckets in EUR for facet UI. */
const PRICE_BUCKETS: Array<{
  value: string;
  label: string;
  min?: number;
  max?: number;
}> = [
  { value: "0-2000", label: "Hasta 2.000 €", min: 0, max: 2000 },
  { value: "2000-3000", label: "2.000 – 3.000 €", min: 2000, max: 3000 },
  { value: "3000-4000", label: "3.000 – 4.000 €", min: 3000, max: 4000 },
  { value: "4000+", label: "Más de 4.000 €", min: 4000 },
];

export function priceBucketToRange(value: string): {
  priceMin?: number;
  priceMax?: number;
} {
  const b = PRICE_BUCKETS.find((x) => x.value === value);
  if (!b) return {};
  return { priceMin: b.min, priceMax: b.max };
}

export function priceRangeToBucket(
  priceMin?: number,
  priceMax?: number,
): string | undefined {
  if (priceMin == null && priceMax == null) return undefined;
  const hit = PRICE_BUCKETS.find(
    (b) => b.min === priceMin && b.max === priceMax,
  );
  return hit?.value;
}

/**
 * Facet options + counts from the **universe** (pre-context list).
 * Pass `icons` when nested moto media is missing (common in mirror snapshots).
 */
export function buildMotoFacetOptions(
  universe: readonly Moto[] | null | undefined,
  query: MotoCatalogQuery,
  icons?: CatalogIconIndex,
): MotoFacetOptions {
  const list = (universe ?? []).filter(Boolean);
  const activeCount = list.filter((m) => m.active).length;
  const inactiveCount = list.length - activeCount;
  const results = filterMotos(list, query);

  const baseWithout = (omit: keyof MotoCatalogQuery): MotoCatalogQuery => {
    const next: MotoCatalogQuery = { ...query };
    if (omit === "marcas") next.marcas = undefined;
    if (omit === "tipos") next.tipos = undefined;
    if (omit === "clases") next.clases = undefined;
    if (omit === "powertrain") {
      next.powertrain = undefined;
      next.normativa = undefined;
      next.engineType = undefined;
    }
    if (omit === "priceMin") {
      next.priceMin = undefined;
      next.priceMax = undefined;
    }
    return next;
  };

  const marcas = new Map<string, FacetOption>();
  const tipos = new Map<string, FacetOption>();
  const clases = new Map<string, FacetOption>();
  const powertrain = new Map<string, FacetOption>();
  const years = new Map<string, FacetOption>();
  const prices = new Map<string, FacetOption>();

  const collectFromMoto = (m: Moto) => {
    const name = m.company?.name;
    if (name) {
      bump(marcas, catalogSlug(name), name, resolveIcon(m.company?.image?.url));
    }
    const typeLabel = m.motoType?.fullName ?? m.motoType?.name;
    const typeName = m.motoType?.name ?? m.motoType?.fullName;
    if (typeName && typeLabel) {
      bump(
        tipos,
        catalogSlug(typeName),
        typeLabel,
        resolveIcon(m.motoType?.image?.url),
      );
    }
    const className = m.motoType?.motoClass?.name;
    if (className) {
      bump(
        clases,
        catalogSlug(className),
        className,
        resolveIcon(m.motoType?.motoClass?.image?.url),
      );
    }
    const pt = powertrainValueForMoto(m);
    if (pt) bump(powertrain, pt, powertrainLabel(pt));
    if (m.year != null) {
      const y = String(m.year);
      bump(years, y, y);
    }
    if (m.priece != null) {
      for (const b of PRICE_BUCKETS) {
        const inBucket =
          b.max == null
            ? m.priece >= (b.min ?? 0)
            : m.priece >= (b.min ?? 0) && m.priece < b.max;
        if (inBucket) bump(prices, b.value, b.label);
      }
    }
  };

  const hasFacetSelections = Boolean(
    query.marcas?.length ||
      query.tipos?.length ||
      query.clases?.length ||
      query.powertrain?.length ||
      query.engineType?.length ||
      query.normativa?.length ||
      query.priceMin != null ||
      query.priceMax != null ||
      query.yearMin != null ||
      query.yearMax != null,
  );

  if (!hasFacetSelections) {
    // Default browse: one pass over filtered results fills all facet buckets.
    for (const m of results) collectFromMoto(m);
  } else {
    for (const m of filterMotos(list, baseWithout("marcas"))) {
      const name = m.company?.name;
      if (name) {
        bump(
          marcas,
          catalogSlug(name),
          name,
          resolveIcon(m.company?.image?.url),
        );
      }
    }
    for (const m of filterMotos(list, baseWithout("tipos"))) {
      const label = m.motoType?.fullName ?? m.motoType?.name;
      const name = m.motoType?.name ?? m.motoType?.fullName;
      if (name && label) {
        bump(
          tipos,
          catalogSlug(name),
          label,
          resolveIcon(m.motoType?.image?.url),
        );
      }
    }
    for (const m of filterMotos(list, baseWithout("clases"))) {
      const name = m.motoType?.motoClass?.name;
      if (name) {
        bump(
          clases,
          catalogSlug(name),
          name,
          resolveIcon(m.motoType?.motoClass?.image?.url),
        );
      }
    }
    for (const m of filterMotos(list, baseWithout("powertrain"))) {
      const value = powertrainValueForMoto(m);
      if (value) bump(powertrain, value, powertrainLabel(value));
    }
    const withoutYears: MotoCatalogQuery = {
      ...query,
      yearMin: undefined,
      yearMax: undefined,
    };
    for (const m of filterMotos(list, withoutYears)) {
      if (m.year != null) {
        const y = String(m.year);
        bump(years, y, y);
      }
    }

    const withoutPrice = baseWithout("priceMin");
    for (const m of filterMotos(list, withoutPrice)) {
      if (m.priece == null) continue;
      for (const b of PRICE_BUCKETS) {
        const inBucket =
          b.max == null
            ? m.priece >= (b.min ?? 0)
            : m.priece >= (b.min ?? 0) && m.priece < b.max;
        if (inBucket) bump(prices, b.value, b.label);
      }
    }
  }

  const powertrainOpts = Array.from(powertrain.values()).sort((a, b) =>
    comparePowertrainValues(a.value, b.value),
  );

  const result: MotoFacetOptions = {
    marcas: toSortedOptions(marcas),
    tipos: toSortedOptions(tipos),
    clases: toSortedOptions(clases),
    powertrain: powertrainOpts,
    normativa: [],
    engineType: [],
    years: toSortedOptions(years).sort(
      (a, b) => Number(b.value) - Number(a.value),
    ),
    prices: PRICE_BUCKETS.map((b) => prices.get(b.value)).filter(
      Boolean,
    ) as FacetOption[],
    activeCount,
    inactiveCount,
    resultCount: results.length,
  };

  if (icons) enrichFacetIcons(result, icons);
  return result;
}

export function buildArticleFacetOptions(
  universe: readonly Article[] | null | undefined,
  query: ArticleCatalogQuery,
  icons?: CatalogIconIndex,
): ArticleFacetOptions {
  const list = (universe ?? []).filter((a) => a && a.visible !== false);
  const results = filterArticles(list, query);

  /** Articles the other filters leave: each facet offers what they allow. */
  const without = (
    omit: "tipos" | "marcas" | "tiposMoto" | "clasesMoto" | "motos",
  ) => filterArticles(list, { ...query, [omit]: undefined });

  const tipos = new Map<string, FacetOption>();
  const marcas = new Map<string, FacetOption>();
  const tiposMoto = new Map<string, FacetOption>();
  const clasesMoto = new Map<string, FacetOption>();
  const motos = new Map<string, FacetOption>();

  for (const a of without("tipos")) {
    const name = a.articleType?.name;
    if (name) bump(tipos, catalogSlug(name), name);
  }
  for (const a of without("marcas")) {
    for (const c of a.relatedCompanies ?? []) {
      if (c?.name) {
        bump(marcas, catalogSlug(c.name), c.name, resolveIcon(c.image?.url));
      }
    }
  }
  for (const a of without("tiposMoto")) {
    // An article about two motos of one type counts once.
    const seen = new Set<string>();
    for (const m of a.relatedMotos ?? []) {
      const name = m?.motoType?.name;
      const slug = catalogSlug(name ?? "");
      if (!name || seen.has(slug)) continue;
      seen.add(slug);
      bump(tiposMoto, slug, m.motoType?.fullName ?? name);
    }
  }
  for (const a of without("clasesMoto")) {
    const seen = new Set<string>();
    for (const m of a.relatedMotos ?? []) {
      const name = m?.motoType?.motoClass?.name;
      const slug = catalogSlug(name ?? "");
      if (!name || seen.has(slug)) continue;
      seen.add(slug);
      bump(clasesMoto, slug, name);
    }
  }
  for (const a of without("motos")) {
    for (const m of a.relatedMotos ?? []) {
      if (!m?.moto125Id) continue;
      const brandSlug = catalogSlug(m.company?.name ?? "");
      // Only the motos of the brands and types chosen, not their rivals.
      if (query.marcas?.length && !query.marcas.includes(brandSlug)) continue;
      const typeSlug = catalogSlug(m.motoType?.name ?? "");
      if (query.tiposMoto?.length && !query.tiposMoto.includes(typeSlug)) {
        continue;
      }
      const label = m.fullName ?? m.modelName ?? m.moto125Id;
      bump(motos, m.moto125Id, label, undefined, brandSlug || undefined);
    }
  }

  const result: ArticleFacetOptions = {
    tipos: toSortedOptions(tipos),
    marcas: toSortedOptions(marcas),
    tiposMoto: toSortedOptions(tiposMoto),
    clasesMoto: toSortedOptions(clasesMoto),
    motos: toSortedOptions(motos),
    tags: [],
    resultCount: results.length,
  };
  if (icons) {
    for (const o of result.tiposMoto) o.iconUrl = icons.typeBySlug.get(o.value);
    for (const o of result.clasesMoto) {
      o.iconUrl = icons.classBySlug.get(o.value);
    }
  }
  if (icons) enrichFacetIcons(result, icons);
  return result;
}
