import type { CatalogGroupMode } from "./types.js";

export type CatalogViewIconId = "group-flat" | "group-type";

export type CatalogViewOption = {
  value: string;
  label: string;
  description?: string;
  icon?: CatalogViewIconId;
};

export function normalizeCatalogGroup(
  value: string | null | undefined,
): CatalogGroupMode | undefined {
  return value === "type" ? "type" : undefined;
}
