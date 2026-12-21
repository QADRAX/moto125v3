import type { MotoEngineType, MotoNormativa } from "@moto125/domain-types";
import type {
  ArticleCatalogQuery,
  ArticleCatalogSort,
  BrandCatalogQuery,
  BrandCatalogSort,
  CatalogGroupMode,
  CatalogViewMode,
  MotoCatalogQuery,
  MotoCatalogSort,
  SearchTab,
} from "./types.js";
import {
  joinCsvParam,
  parseCsvParam,
  parseOptionalInt,
  parseSearchQuery,
} from "./normalize.js";
import { legacyToPowertrain } from "./powertrain.js";
import { normalizeCatalogGroup } from "./viewOptions.js";

export type SearchParamsLike = {
  get(name: string): string | null;
};

export type SearchParamsRecord = Record<string, string | string[] | undefined>;

const NORMATIVA_VALUES: MotoNormativa[] = [
  "Euro 1",
  "Euro 2",
  "Euro 3",
  "Euro 4",
  "Euro 5",
  "Euro 5plus",
];

const ENGINE_VALUES: MotoEngineType[] = ["combustión", "eléctrico", "hibrido"];

function first(
  params: SearchParamsLike | SearchParamsRecord,
  key: string,
): string | null {
  if (typeof (params as SearchParamsLike).get === "function") {
    return (params as SearchParamsLike).get(key);
  }
  const v = (params as SearchParamsRecord)[key];
  if (Array.isArray(v)) return v[0] ?? null;
  return v ?? null;
}

function parseNormativa(raw: string[]): MotoNormativa[] {
  return raw.filter((v): v is MotoNormativa =>
    (NORMATIVA_VALUES as string[]).includes(v),
  );
}

function parseEngine(raw: string[]): MotoEngineType[] {
  return raw.filter((v): v is MotoEngineType =>
    (ENGINE_VALUES as string[]).includes(v),
  );
}

function parseMotoSort(raw: string | null): MotoCatalogSort | undefined {
  if (
    raw === "default" ||
    raw === "name" ||
    raw === "name-asc" ||
    raw === "name-desc" ||
    raw === "year-desc" ||
    raw === "year-asc"
  ) {
    return raw === "name" ? "name-asc" : raw;
  }
  return undefined;
}

/** Old density links (`grid-2`, `grid-3`, `grid-4`) open the grid. */
function parseCatalogView(raw: string | null): CatalogViewMode | undefined {
  if (raw === "list") return "list";
  return raw?.startsWith("grid") ? "grid" : undefined;
}

function parseCatalogGroup(raw: string | null): CatalogGroupMode | undefined {
  return normalizeCatalogGroup(raw);
}

function parseBrandSort(raw: string | null): BrandCatalogSort | undefined {
  if (
    raw === "default" ||
    raw === "name" ||
    raw === "name-asc" ||
    raw === "name-desc"
  ) {
    return raw === "name" ? "name-asc" : raw;
  }
  return undefined;
}

function parseArticleSort(raw: string | null): ArticleCatalogSort | undefined {
  if (
    raw === "date-desc" ||
    raw === "date-asc" ||
    raw === "title" ||
    raw === "title-asc" ||
    raw === "title-desc"
  ) {
    return raw === "title" ? "title-asc" : raw;
  }
  return undefined;
}

/**
 * Parse moto catalog filters from URLSearchParams or a Next.js searchParams record.
 *
 * Availability:
 * - default → en tiendas only
 * - `hist=1` → include históricas (with active)
 * - `hist=only` → históricas only
 * - `avail=all` → neither toggle (show all)
 * - legacy `active=0` → active + históricas
 *
 * Powertrain: `motor=combustion:Euro 5,electrico,hibrido`
 * Legacy `normativa` / `engine` still accepted and mapped.
 */
export function parseMotoCatalogSearchParams(
  params: SearchParamsLike | SearchParamsRecord,
): MotoCatalogQuery {
  const activeRaw = first(params, "active");
  const histRaw = first(params, "hist");
  const availRaw = first(params, "avail");

  let includeActive = true;
  let includeHistorical = false;
  if (availRaw === "all") {
    includeActive = false;
    includeHistorical = false;
  } else if (histRaw === "only") {
    includeActive = false;
    includeHistorical = true;
  } else if (histRaw === "1" || histRaw === "true") {
    includeActive = true;
    includeHistorical = true;
  } else if (activeRaw === "0" || activeRaw === "false") {
    includeActive = true;
    includeHistorical = true;
  }

  const q = parseSearchQuery(first(params, "q")) || undefined;
  const marcas = parseCsvParam(first(params, "marca"));
  const tipos = parseCsvParam(first(params, "tipo"));
  const clases = parseCsvParam(first(params, "clase"));
  const motorRaw = parseCsvParam(first(params, "motor"));
  const normativa = parseNormativa(parseCsvParam(first(params, "normativa")));
  const engineType = parseEngine(parseCsvParam(first(params, "engine")));
  const powertrain =
    motorRaw.length > 0
      ? motorRaw
      : legacyToPowertrain({ engineType, normativa });
  const yearMin = parseOptionalInt(first(params, "yearMin"));
  const yearMax = parseOptionalInt(first(params, "yearMax"));
  const priceMin = parseOptionalInt(first(params, "priceMin"));
  const priceMax = parseOptionalInt(first(params, "priceMax"));
  const sort = parseMotoSort(first(params, "sort"));
  const group = parseCatalogGroup(first(params, "group"));

  return {
    includeActive,
    includeHistorical,
    activeOnly: includeActive && !includeHistorical,
    q,
    marcas: marcas.length ? marcas : undefined,
    tipos: tipos.length ? tipos : undefined,
    clases: clases.length ? clases : undefined,
    powertrain: powertrain?.length ? powertrain : undefined,
    yearMin,
    yearMax,
    priceMin,
    priceMax,
    sort,
    group,
  };
}

export function parseArticleCatalogSearchParams(
  params: SearchParamsLike | SearchParamsRecord,
): ArticleCatalogQuery {
  const q = parseSearchQuery(first(params, "q")) || undefined;
  const marcas = parseCsvParam(first(params, "marca"));
  const tiposMoto = parseCsvParam(first(params, "tipoMoto"));
  const clasesMoto = parseCsvParam(first(params, "claseMoto"));
  const motos = parseCsvParam(first(params, "moto"));
  const sort = parseArticleSort(first(params, "sort"));
  const view = parseCatalogView(first(params, "view"));

  return {
    q,
    marcas: marcas.length ? marcas : undefined,
    tiposMoto: tiposMoto.length ? tiposMoto : undefined,
    clasesMoto: clasesMoto.length ? clasesMoto : undefined,
    motos: motos.length ? motos : undefined,
    sort,
    view,
  };
}

export function parseSearchTab(
  params: SearchParamsLike | SearchParamsRecord,
): SearchTab {
  const tab = first(params, "tab");
  if (tab === "motos" || tab === "marcas" || tab === "articulos") return tab;
  return "articulos";
}

/** Serialize moto query to a plain record (omit defaults). */
export function serializeMotoCatalogQuery(
  query: MotoCatalogQuery,
  opts?: { omitActiveDefault?: boolean },
): Record<string, string> {
  const out: Record<string, string> = {};
  const hasExplicit =
    query.includeActive !== undefined || query.includeHistorical !== undefined;

  let includeActive: boolean;
  let includeHistorical: boolean;
  if (hasExplicit) {
    includeActive = query.includeActive === true;
    includeHistorical = query.includeHistorical === true;
  } else if (query.activeOnly === false) {
    includeActive = true;
    includeHistorical = true;
  } else {
    includeActive = true;
    includeHistorical = false;
  }

  if (!includeActive && !includeHistorical) {
    out.avail = "all";
  } else if (!includeActive && includeHistorical) {
    out.hist = "only";
  } else if (includeActive && includeHistorical) {
    out.hist = "1";
  }

  if (query.q) out.q = query.q;
  const marca = joinCsvParam(query.marcas);
  if (marca) out.marca = marca;
  const tipo = joinCsvParam(query.tipos);
  if (tipo) out.tipo = tipo;
  const clase = joinCsvParam(query.clases);
  if (clase) out.clase = clase;
  const motor = joinCsvParam(
    query.powertrain ??
      legacyToPowertrain({
        engineType: query.engineType,
        normativa: query.normativa,
      }),
  );
  if (motor) out.motor = motor;
  if (query.yearMin != null) out.yearMin = String(query.yearMin);
  if (query.yearMax != null) out.yearMax = String(query.yearMax);
  if (query.priceMin != null) out.priceMin = String(query.priceMin);
  if (query.priceMax != null) out.priceMax = String(query.priceMax);
  if (query.sort && query.sort !== "default") {
    out.sort = query.sort === "name" ? "name-asc" : query.sort;
  }
  if (query.group === "type") out.group = "type";

  void opts;
  return out;
}

export function serializeArticleCatalogQuery(
  query: ArticleCatalogQuery,
): Record<string, string> {
  const out: Record<string, string> = {};
  if (query.q) out.q = query.q;
  // Type scope lives in the path (`/articulos/tipo/[tipo]`), not query string.
  const marca = joinCsvParam(query.marcas);
  if (marca) out.marca = marca;
  const tipoMoto = joinCsvParam(query.tiposMoto);
  if (tipoMoto) out.tipoMoto = tipoMoto;
  const claseMoto = joinCsvParam(query.clasesMoto);
  if (claseMoto) out.claseMoto = claseMoto;
  const moto = joinCsvParam(query.motos);
  if (moto) out.moto = moto;
  if (query.sort && query.sort !== "date-desc") {
    out.sort = query.sort === "title" ? "title-asc" : query.sort;
  }
  if (query.view === "list") out.view = "list";
  return out;
}

/** Build `?a=1&b=2` (empty string when no params). */
export function toSearchParamsString(
  record: Record<string, string | undefined>,
): string {
  const sp = new URLSearchParams();
  for (const [k, v] of Object.entries(record)) {
    if (v != null && v !== "") sp.set(k, v);
  }
  const s = sp.toString();
  return s ? `?${s}` : "";
}

/** Href for a path + query record. */
export function catalogHref(
  pathname: string,
  record: Record<string, string | undefined>,
): string {
  return `${pathname}${toSearchParamsString(record)}`;
}

/** Merge patch into moto query and return href. */
export function motoCatalogHref(
  pathname: string,
  query: MotoCatalogQuery,
  patch?: Partial<MotoCatalogQuery>,
  extra?: Record<string, string | undefined>,
): string {
  return catalogHref(pathname, {
    ...serializeMotoCatalogQuery({ ...query, ...patch }),
    ...extra,
  });
}

export function articleCatalogHref(
  pathname: string,
  query: ArticleCatalogQuery,
  patch?: Partial<ArticleCatalogQuery>,
  extra?: Record<string, string | undefined>,
): string {
  return catalogHref(pathname, {
    ...serializeArticleCatalogQuery({ ...query, ...patch }),
    ...extra,
  });
}

/** Toggle a single value in a multi-select string list. */
export function toggleFacetValue(
  current: string[] | undefined,
  value: string,
): string[] | undefined {
  const set = new Set(current ?? []);
  if (set.has(value)) set.delete(value);
  else set.add(value);
  const next = Array.from(set);
  return next.length ? next : undefined;
}

/** Whether any non-default moto filters are applied. */
export function hasActiveMotoFilters(query: MotoCatalogQuery): boolean {
  const includeActive = query.includeActive !== false;
  const includeHistorical = query.includeHistorical === true;
  const bothOff =
    query.includeActive === false && query.includeHistorical !== true;
  const nonDefaultAvailability =
    bothOff || includeHistorical || query.activeOnly === false;
  return Boolean(
    query.q ||
      query.marcas?.length ||
      query.tipos?.length ||
      query.clases?.length ||
      query.powertrain?.length ||
      query.normativa?.length ||
      query.engineType?.length ||
      query.yearMin != null ||
      query.yearMax != null ||
      query.priceMin != null ||
      query.priceMax != null ||
      (query.sort && query.sort !== "default") ||
      nonDefaultAvailability,
  );
}

export function clearMotoCatalogQuery(): MotoCatalogQuery {
  return {
    includeActive: true,
    includeHistorical: false,
    activeOnly: true,
  };
}

export function hasActiveArticleFilters(query: ArticleCatalogQuery): boolean {
  return Boolean(
    query.q ||
      query.marcas?.length ||
      query.tiposMoto?.length ||
      query.clasesMoto?.length ||
      query.motos?.length ||
      (query.sort && query.sort !== "date-desc"),
  );
}

export function clearArticleCatalogQuery(): ArticleCatalogQuery {
  return {};
}

/** Map moto URL params onto brand-index filters. */
export function parseBrandCatalogSearchParams(
  params: SearchParamsLike | SearchParamsRecord,
): BrandCatalogQuery {
  const moto = parseMotoCatalogSearchParams(params);
  return {
    q: moto.q,
    withActiveMotos: moto.includeActive !== false,
    includeHistorical: moto.includeHistorical === true,
    tipos: moto.tipos,
    clases: moto.clases,
    powertrain: moto.powertrain,
    engineType: moto.engineType,
    sort:
      parseBrandSort(first(params, "sort")) ??
      (moto.sort === "name-desc"
        ? "name-desc"
        : moto.sort === "name-asc" || moto.sort === "name"
          ? "name-asc"
          : moto.sort === "default"
            ? "default"
            : undefined),
  };
}

export function serializeBrandCatalogQuery(
  query: BrandCatalogQuery,
): Record<string, string> {
  const brandSort =
    !query.sort || query.sort === "default"
      ? undefined
      : query.sort === "name" || query.sort === "name-asc"
        ? ("name-asc" as const)
        : query.sort === "name-desc"
          ? ("name-desc" as const)
          : undefined;
  const out = serializeMotoCatalogQuery({
    q: query.q,
    tipos: query.tipos,
    clases: query.clases,
    powertrain: query.powertrain,
    engineType: query.engineType,
    sort: brandSort,
    includeActive: query.withActiveMotos !== false,
    includeHistorical: query.includeHistorical === true,
  });
  // Brand index only uses `hist=1` for discontinued brands; drop other avail keys.
  delete out.avail;
  delete out.active;
  if (query.includeHistorical !== true) {
    delete out.hist;
  }
  return out;
}

export function brandCatalogHref(
  pathname: string,
  query: BrandCatalogQuery,
  patch?: Partial<BrandCatalogQuery>,
  extra?: Record<string, string | undefined>,
): string {
  return catalogHref(pathname, {
    ...serializeBrandCatalogQuery({ ...query, ...patch }),
    ...extra,
  });
}
