import type { UiMessages } from "../../messages/types.js";
import type { CatalogGroupMode, CatalogViewMode } from "./types.js";
import { DEFAULT_CATALOG_VIEW } from "./types.js";

export type CatalogViewIconId =
  | "list"
  | "grid-2"
  | "grid-3"
  | "grid-4"
  | "group-flat"
  | "group-type";

export type CatalogViewOption = {
  value: string;
  label: string;
  description?: string;
  icon?: CatalogViewIconId;
};

/** auto-fill min track for catalog density (sm≈140, md≈220, lg≈280). */
export type CatalogGridDensity = "sm" | "md" | "lg";

export type GridPropsForView = {
  min: CatalogGridDensity;
};

/** @deprecated Prefer {@link GridPropsForView} / {@link gridPropsForView}. */
export type AutoFillGridPropsForView = GridPropsForView;

/**
 * @deprecated Prefer {@link gridPropsForView} with Grid `min`.
 */
export type EntityGridColumnProps = {
  columns: 1 | 2 | 3 | 4;
  columnsSm?: 1 | 2 | 3 | 4;
  columnsLg?: 1 | 2 | 3 | 4;
};

/** Normalize legacy `grid` → `grid-3`. */
export function normalizeCatalogView(
  value: string | null | undefined,
): Exclude<CatalogViewMode, "grid"> {
  if (value === "list") return "list";
  if (value === "grid-2") return "grid-2";
  if (value === "grid-4") return "grid-4";
  if (value === "grid-3" || value === "grid" || !value) {
    return DEFAULT_CATALOG_VIEW;
  }
  return DEFAULT_CATALOG_VIEW;
}

export function isListView(view: CatalogViewMode | null | undefined): boolean {
  return normalizeCatalogView(view) === "list";
}

/**
 * Density → auto-fill min card width for {@link Grid} `min`.
 * - grid-2 (amplia): lg ≈ 280px
 * - grid-3 (media): md ≈ 220px
 * - grid-4 (compacta): sm ≈ 140px
 */
export function gridPropsForView(
  view: CatalogViewMode | null | undefined,
): GridPropsForView {
  switch (normalizeCatalogView(view)) {
    case "grid-2":
      return { min: "lg" };
    case "grid-4":
      return { min: "sm" };
    case "grid-3":
    case "list":
    default:
      return { min: "md" };
  }
}

/** @deprecated Prefer {@link gridPropsForView}. */
export const autoFillGridPropsForView = gridPropsForView;

/**
 * @deprecated Use {@link gridPropsForView} with Grid `min`.
 */
export function entityGridPropsForView(
  view: CatalogViewMode | null | undefined,
): EntityGridColumnProps {
  switch (normalizeCatalogView(view)) {
    case "grid-2":
      return { columns: 1, columnsSm: 2, columnsLg: 2 };
    case "grid-4":
      return { columns: 2, columnsSm: 3, columnsLg: 4 };
    case "grid-3":
    case "list":
    default:
      return { columns: 1, columnsSm: 2, columnsLg: 3 };
  }
}

export function normalizeCatalogGroup(
  value: string | null | undefined,
): CatalogGroupMode | undefined {
  return value === "type" ? "type" : undefined;
}

function layoutOptions(
  m: UiMessages["catalog"],
  includeList: boolean,
): CatalogViewOption[] {
  const grids: CatalogViewOption[] = [
    {
      value: "grid-2",
      label: m.viewGrid2,
      description: m.viewGrid2Desc,
      icon: "grid-2",
    },
    {
      value: "grid-3",
      label: m.viewGrid3,
      description: m.viewGrid3Desc,
      icon: "grid-3",
    },
    {
      value: "grid-4",
      label: m.viewGrid4,
      description: m.viewGrid4Desc,
      icon: "grid-4",
    },
  ];
  if (!includeList) return grids;
  return [
    {
      value: "list",
      label: m.viewList,
      description: m.viewListDesc,
      icon: "list",
    },
    ...grids,
  ];
}

/** `/motos/[class]/[type]` — density only. */
export function motoTypeViewOptions(
  m: UiMessages["catalog"],
): CatalogViewOption[] {
  return layoutOptions(m, false);
}

/** Brand index / articles — list + density. */
export function brandIndexViewOptions(
  m: UiMessages["catalog"],
): CatalogViewOption[] {
  return layoutOptions(m, true);
}

export function articleViewOptions(
  m: UiMessages["catalog"],
): CatalogViewOption[] {
  return layoutOptions(m, true);
}

/** Brand detail layout options (list + density). */
export function brandDetailViewOptions(
  m: UiMessages["catalog"],
): CatalogViewOption[] {
  return layoutOptions(m, true);
}

/** Brand detail grouping options (secondary menu section). */
export function brandDetailGroupOptions(
  m: UiMessages["catalog"],
): CatalogViewOption[] {
  return [
    {
      value: "none",
      label: m.viewGroupFlat,
      description: m.viewGroupFlatDesc,
      icon: "group-flat",
    },
    {
      value: "type",
      label: m.viewGroupType,
      description: m.viewGroupTypeDesc,
      icon: "group-type",
    },
  ];
}
