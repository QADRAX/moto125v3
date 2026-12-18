import type { Article, Company, Moto } from "@moto125/domain-types";
import type {
  BrandCatalogQuery,
  BrandFacetOptions,
  FacetOption,
} from "./types.js";
import { catalogSlug, normalizeSearchText } from "./normalize.js";
import { mediaUrl } from "../mediaUrl.js";
import {
  comparePowertrainValues,
  legacyToPowertrain,
  matchesPowertrain,
  powertrainLabel,
  powertrainValueForMoto,
} from "./powertrain.js";
import { buildCatalogPopularityIndex } from "./popularity.js";
import { enrichFacetIcons, type CatalogIconIndex } from "./catalogIcons.js";

export type BrandListItem = {
  company: Company;
  activeCount: number;
  historicalCount: number;
  totalCount: number;
  /** Editorial popularity from linked articles (recency + consistency). */
  popularityScore: number;
  typeLabels: string[];
  classLabels: string[];
  typeSlugs: string[];
  classSlugs: string[];
};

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

function sortOpts(map: Map<string, FacetOption>): FacetOption[] {
  return Array.from(map.values()).sort((a, b) =>
    a.label.localeCompare(b.label, "es", { sensitivity: "base" }),
  );
}

/** Enrich companies with moto counts, taxonomy labels, and article popularity. */
export function buildBrandListItems(
  companies: readonly Company[] | null | undefined,
  motos: readonly Moto[] | null | undefined,
  articles?: readonly Article[] | null,
): BrandListItem[] {
  const byCompany = new Map<string, Moto[]>();
  for (const m of motos ?? []) {
    const id = m.company?.documentId;
    if (!id) continue;
    const list = byCompany.get(id) ?? [];
    list.push(m);
    byCompany.set(id, list);
  }

  const popularity = buildCatalogPopularityIndex(articles, {
    companies: companies ?? [],
  });

  return (companies ?? [])
    .filter(Boolean)
    .map((company) => {
      const list = byCompany.get(company.documentId) ?? [];
      const active = list.filter((m) => m.active);
      const historical = list.filter((m) => !m.active);
      const types = new Map<string, string>();
      const classes = new Map<string, string>();
      for (const m of list) {
        const tName = m.motoType?.fullName ?? m.motoType?.name;
        const tSlug = catalogSlug(
          m.motoType?.name ?? m.motoType?.fullName ?? "",
        );
        if (tName && tSlug) types.set(tSlug, tName);
        const cName = m.motoType?.motoClass?.name;
        const cSlug = catalogSlug(cName ?? "");
        if (cName && cSlug) classes.set(cSlug, cName);
      }
      return {
        company,
        activeCount: active.length,
        historicalCount: historical.length,
        totalCount: list.length,
        popularityScore: popularity.byCompanyId[company.documentId] ?? 0,
        typeLabels: Array.from(types.values()).sort((a, b) =>
          a.localeCompare(b, "es", { sensitivity: "base" }),
        ),
        classLabels: Array.from(classes.values()).sort((a, b) =>
          a.localeCompare(b, "es", { sensitivity: "base" }),
        ),
        typeSlugs: Array.from(types.keys()),
        classSlugs: Array.from(classes.keys()),
      };
    })
    .sort((a, b) =>
      a.company.name.localeCompare(b.company.name, "es", {
        sensitivity: "base",
      }),
    );
}

function brandMatchesAvailability(
  item: BrandListItem,
  query: BrandCatalogQuery,
): boolean {
  const withActive = query.withActiveMotos !== false;
  const includeHistorical = query.includeHistorical === true;

  if (withActive && item.activeCount > 0) return true;
  if (includeHistorical && item.historicalCount > 0) return true;
  return false;
}

function indexMotosByCompanyId(
  motos: readonly Moto[] | null | undefined,
): Map<string, Moto[]> {
  const byCompany = new Map<string, Moto[]>();
  for (const m of motos ?? []) {
    const id = m.company?.documentId;
    if (!id) continue;
    const list = byCompany.get(id);
    if (list) list.push(m);
    else byCompany.set(id, [m]);
  }
  return byCompany;
}

export function filterBrandListItems(
  items: readonly BrandListItem[],
  query: BrandCatalogQuery,
  motos: readonly Moto[] | null | undefined,
  motosByCompanyId?: Map<string, Moto[]>,
): BrandListItem[] {
  const nq = normalizeSearchText(query.q ?? "");
  const tokens = nq.split(/\s+/).filter(Boolean);
  const powertrain = query.powertrain?.length
    ? query.powertrain
    : legacyToPowertrain({ engineType: query.engineType });
  const includeHistorical = query.includeHistorical === true;
  const byCompany =
    powertrain?.length || motosByCompanyId
      ? (motosByCompanyId ?? indexMotosByCompanyId(motos))
      : undefined;

  return items
    .filter((item) => {
      if (!brandMatchesAvailability(item, query)) return false;

      if (tokens.length) {
        const hay = normalizeSearchText(
          [item.company.name, ...item.typeLabels, ...item.classLabels].join(
            " ",
          ),
        );
        if (!tokens.every((t) => hay.includes(t))) return false;
      }
      if (query.tipos?.length) {
        if (!query.tipos.some((t) => item.typeSlugs.includes(t))) return false;
      }
      if (query.clases?.length) {
        if (!query.clases.some((c) => item.classSlugs.includes(c)))
          return false;
      }
      if (powertrain?.length) {
        const companyMotos = (byCompany?.get(item.company.documentId) ?? []).filter(
          (m) => includeHistorical || m.active,
        );
        const ok = companyMotos.some((m) => matchesPowertrain(m, powertrain));
        if (!ok) return false;
      }
      return true;
    })
    .slice()
    .sort((a, b) => {
      const sort = query.sort ?? "default";
      if (sort === "name" || sort === "name-asc") {
        return (a.company.name ?? "").localeCompare(
          b.company.name ?? "",
          "es",
          {
            sensitivity: "base",
          },
        );
      }
      if (sort === "name-desc") {
        return (b.company.name ?? "").localeCompare(
          a.company.name ?? "",
          "es",
          {
            sensitivity: "base",
          },
        );
      }
      // Popularidad: article recency + consistency, then active models, then name.
      if (b.popularityScore !== a.popularityScore) {
        return b.popularityScore - a.popularityScore;
      }
      if (b.activeCount !== a.activeCount) return b.activeCount - a.activeCount;
      return (a.company.name ?? "").localeCompare(b.company.name ?? "", "es", {
        sensitivity: "base",
      });
    });
}

export function buildBrandFacetOptions(
  items: readonly BrandListItem[],
  query: BrandCatalogQuery,
  motos: readonly Moto[] | null | undefined,
  icons?: CatalogIconIndex,
): BrandFacetOptions {
  const byCompany = indexMotosByCompanyId(motos);
  const filtered = filterBrandListItems(items, query, motos, byCompany);
  const historicalOnlyCount = items.filter(
    (i) => i.activeCount === 0 && i.historicalCount > 0,
  ).length;
  const tipos = new Map<string, FacetOption>();
  const clases = new Map<string, FacetOption>();
  const powertrain = new Map<string, FacetOption>();
  const includeHistorical = query.includeHistorical === true;

  for (const item of filterBrandListItems(
    items,
    { ...query, tipos: undefined },
    motos,
    byCompany,
  )) {
    for (let i = 0; i < item.typeSlugs.length; i++) {
      bump(tipos, item.typeSlugs[i]!, item.typeLabels[i] ?? item.typeSlugs[i]!);
    }
  }
  for (const item of filterBrandListItems(
    items,
    { ...query, clases: undefined },
    motos,
    byCompany,
  )) {
    for (let i = 0; i < item.classSlugs.length; i++) {
      bump(
        clases,
        item.classSlugs[i]!,
        item.classLabels[i] ?? item.classSlugs[i]!,
      );
    }
  }

  for (const item of filterBrandListItems(
    items,
    { ...query, powertrain: undefined, engineType: undefined },
    motos,
    byCompany,
  )) {
    for (const m of byCompany.get(item.company.documentId) ?? []) {
      if (!includeHistorical && !m.active) continue;
      const value = powertrainValueForMoto(m);
      if (value) bump(powertrain, value, powertrainLabel(value));
    }
  }

  for (const m of motos ?? []) {
    if (!includeHistorical && !m.active) continue;
    const slug = catalogSlug(m.motoType?.name ?? m.motoType?.fullName ?? "");
    const opt = tipos.get(slug);
    if (opt && !opt.iconUrl) {
      const url = mediaUrl(m.motoType?.image?.url);
      if (url) opt.iconUrl = url;
    }
    const cslug = catalogSlug(m.motoType?.motoClass?.name ?? "");
    const copt = clases.get(cslug);
    if (copt && !copt.iconUrl) {
      const url = mediaUrl(m.motoType?.motoClass?.image?.url);
      if (url) copt.iconUrl = url;
    }
  }

  const result: BrandFacetOptions = {
    tipos: sortOpts(tipos),
    clases: sortOpts(clases),
    powertrain: Array.from(powertrain.values()).sort((a, b) =>
      comparePowertrainValues(a.value, b.value),
    ),
    engineType: [],
    resultCount: filtered.length,
    historicalOnlyCount,
  };
  if (icons) enrichFacetIcons(result, icons);
  return result;
}

export function clearBrandCatalogQuery(): BrandCatalogQuery {
  return {};
}

export function hasActiveBrandFilters(query: BrandCatalogQuery): boolean {
  return Boolean(
    query.q ||
      query.tipos?.length ||
      query.clases?.length ||
      query.powertrain?.length ||
      query.engineType?.length ||
      query.includeHistorical === true ||
      query.withActiveMotos === false,
  );
}
