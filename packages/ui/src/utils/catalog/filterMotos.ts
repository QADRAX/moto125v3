import type { Moto } from "@moto125/domain-types";
import type { MotoCatalogQuery, MotoCatalogSort } from "./types.js";
import { catalogSlug, normalizeSearchText } from "./normalize.js";
import { matchesAvailability } from "./availability.js";
import { resolveQueryAvailability } from "./resolveAvailability.js";
import {
  legacyToPowertrain,
  matchesPowertrain,
} from "./powertrain.js";

function motoDisplayName(m: Moto): string {
  return m.fullName ?? m.modelName ?? "";
}

function matchesText(m: Moto, q: string): boolean {
  const nq = normalizeSearchText(q);
  if (!nq) return true;
  const tokens = nq.split(/\s+/).filter(Boolean);
  const hay = normalizeSearchText(
    [
      motoDisplayName(m),
      m.modelName,
      m.company?.name,
      m.motoType?.name,
      m.motoType?.fullName,
      m.motoType?.motoClass?.name,
      m.normativa,
      m.engineType,
      m.year != null ? String(m.year) : "",
    ]
      .filter(Boolean)
      .join(" "),
  );
  return tokens.every((t) => hay.includes(t));
}

function matchesSlugList(
  value: string | null | undefined,
  allowed: string[] | undefined,
): boolean {
  if (!allowed?.length) return true;
  const slug = catalogSlug(value ?? "");
  if (!slug) return false;
  return allowed.includes(slug);
}

function compareMotos(a: Moto, b: Moto, sort: MotoCatalogSort): number {
  if (sort === "name") {
    return motoDisplayName(a).localeCompare(motoDisplayName(b), "es", {
      sensitivity: "base",
    });
  }
  if (sort === "year-desc") {
    return (b.year ?? 0) - (a.year ?? 0);
  }
  if (sort === "year-asc") {
    return (a.year ?? 0) - (b.year ?? 0);
  }
  if (a.active !== b.active) return a.active ? -1 : 1;
  const yearDiff = (b.year ?? 0) - (a.year ?? 0);
  if (yearDiff !== 0) return yearDiff;
  return motoDisplayName(a).localeCompare(motoDisplayName(b), "es", {
    sensitivity: "base",
  });
}

/** True when the engine can carry Euro normativa (combustion only). */
export function isCombustionEngine(
  engineType: Moto["engineType"] | null | undefined,
): boolean {
  return !engineType || engineType === "combustión";
}

/** Resolve powertrain selection from new or legacy query fields. */
export function resolveQueryPowertrain(
  query: Pick<MotoCatalogQuery, "powertrain" | "engineType" | "normativa">,
): string[] | undefined {
  if (query.powertrain?.length) return query.powertrain;
  return legacyToPowertrain({
    engineType: query.engineType,
    normativa: query.normativa,
  });
}

/** Filter + sort motos against a {@link MotoCatalogQuery}. */
export function filterMotos(
  motos: readonly Moto[] | null | undefined,
  query: MotoCatalogQuery,
): Moto[] {
  const list = (motos ?? []).filter(Boolean);
  const sort = query.sort ?? "default";
  const availability = resolveQueryAvailability(query);
  const powertrain = resolveQueryPowertrain(query);

  const filtered = list.filter((m) => {
    if (!matchesAvailability(m.active, availability)) return false;
    if (!matchesText(m, query.q ?? "")) return false;
    if (!matchesSlugList(m.company?.name, query.marcas)) return false;
    if (
      !matchesSlugList(
        m.motoType?.name ?? m.motoType?.fullName,
        query.tipos,
      )
    ) {
      return false;
    }
    if (!matchesSlugList(m.motoType?.motoClass?.name, query.clases)) {
      return false;
    }
    if (!matchesPowertrain(m, powertrain)) return false;
    if (query.yearMin != null && (m.year == null || m.year < query.yearMin)) {
      return false;
    }
    if (query.yearMax != null && (m.year == null || m.year > query.yearMax)) {
      return false;
    }
    if (
      query.priceMin != null &&
      (m.priece == null || m.priece < query.priceMin)
    ) {
      return false;
    }
    if (
      query.priceMax != null &&
      (m.priece == null || m.priece > query.priceMax)
    ) {
      return false;
    }
    return true;
  });

  return filtered.slice().sort((a, b) => compareMotos(a, b, sort));
}

export function findMotoGenerations(
  motos: readonly Moto[] | null | undefined,
  current: Moto,
): Moto[] {
  const companyId = current.company?.documentId;
  const model = (current.modelName || "").trim().toLowerCase();
  if (!companyId || !model) return [];

  return filterMotos(motos, {
    includeActive: true,
    includeHistorical: true,
    sort: "year-desc",
  }).filter(
    (m) =>
      m.documentId !== current.documentId &&
      m.company?.documentId === companyId &&
      (m.modelName || "").trim().toLowerCase() === model,
  );
}

export function findRelatedByType(
  motos: readonly Moto[] | null | undefined,
  current: Moto,
  opts?: { activeOnly?: boolean; limit?: number },
): Moto[] {
  const typeId = current.motoType?.documentId;
  if (!typeId) return [];
  const activeOnly = opts?.activeOnly ?? true;
  const list = filterMotos(motos, {
    includeActive: true,
    includeHistorical: !activeOnly,
    sort: "default",
  }).filter(
    (m) =>
      m.documentId !== current.documentId &&
      m.motoType?.documentId === typeId,
  );
  return opts?.limit != null ? list.slice(0, opts.limit) : list;
}

export function findRelatedByBrand(
  motos: readonly Moto[] | null | undefined,
  current: Moto,
  opts?: { activeOnly?: boolean; limit?: number },
): Moto[] {
  const companyId = current.company?.documentId;
  if (!companyId) return [];
  const activeOnly = opts?.activeOnly ?? true;
  const list = filterMotos(motos, {
    includeActive: true,
    includeHistorical: !activeOnly,
    sort: "default",
  }).filter(
    (m) =>
      m.documentId !== current.documentId &&
      m.company?.documentId === companyId,
  );
  return opts?.limit != null ? list.slice(0, opts.limit) : list;
}
