import type { UiMessages } from "../../messages/types.js";
import type {
  ArticleCatalogSort,
  BrandCatalogSort,
  MotoCatalogSort,
} from "./types.js";

export type CatalogSortDirection = "asc" | "desc" | "neutral";

export type CatalogSortOption = {
  value: string;
  label: string;
  /** Visual hint for the sort menu (arrows). */
  direction?: CatalogSortDirection;
};

export function motoSortOptions(
  m: UiMessages["catalog"],
): CatalogSortOption[] {
  return [
    { value: "default", label: m.sortPopularidad, direction: "neutral" },
    { value: "name-asc", label: m.sortNameAsc, direction: "asc" },
    { value: "name-desc", label: m.sortNameDesc, direction: "desc" },
    { value: "year-desc", label: m.sortYearDesc, direction: "desc" },
    { value: "year-asc", label: m.sortYearAsc, direction: "asc" },
  ];
}

export function brandSortOptions(
  m: UiMessages["catalog"],
): CatalogSortOption[] {
  return [
    { value: "default", label: m.sortPopularidad, direction: "neutral" },
    { value: "name-asc", label: m.sortNameAsc, direction: "asc" },
    { value: "name-desc", label: m.sortNameDesc, direction: "desc" },
  ];
}

export function articleSortOptions(
  m: UiMessages["catalog"],
): CatalogSortOption[] {
  return [
    { value: "date-desc", label: m.sortDateDesc, direction: "desc" },
    { value: "date-asc", label: m.sortDateAsc, direction: "asc" },
    { value: "title-asc", label: m.sortTitleAsc, direction: "asc" },
    { value: "title-desc", label: m.sortTitleDesc, direction: "desc" },
  ];
}

/** Normalize legacy `name` → `name-asc`. */
export function normalizeMotoSort(
  value: string | null | undefined,
): MotoCatalogSort {
  if (value === "name") return "name-asc";
  if (
    value === "default" ||
    value === "name-asc" ||
    value === "name-desc" ||
    value === "year-desc" ||
    value === "year-asc"
  ) {
    return value;
  }
  return "default";
}

export function normalizeBrandSort(
  value: string | null | undefined,
): BrandCatalogSort {
  if (value === "name") return "name-asc";
  if (value === "default" || value === "name-asc" || value === "name-desc") {
    return value;
  }
  return "default";
}

export function normalizeArticleSort(
  value: string | null | undefined,
): ArticleCatalogSort {
  if (value === "title") return "title-asc";
  if (
    value === "date-desc" ||
    value === "date-asc" ||
    value === "title-asc" ||
    value === "title-desc"
  ) {
    return value;
  }
  return "date-desc";
}

export function asMotoSort(value: string): MotoCatalogSort {
  return normalizeMotoSort(value);
}

export function asBrandSort(value: string): BrandCatalogSort {
  return normalizeBrandSort(value);
}

export function asArticleSort(value: string): ArticleCatalogSort {
  return normalizeArticleSort(value);
}

/** Default sort value for each catalog (used by sort trigger “active” state). */
export function defaultMotoSort(): MotoCatalogSort {
  return "default";
}

export function defaultBrandSort(): BrandCatalogSort {
  return "default";
}

export function defaultArticleSort(): ArticleCatalogSort {
  return "date-desc";
}
