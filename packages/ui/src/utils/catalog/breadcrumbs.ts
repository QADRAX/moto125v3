import type { BreadcrumbItem } from "../../components/generic/molecules/navigation/Breadcrumbs/Breadcrumbs.type.js";

const HOME_LABELS = new Set(["inicio", "home", "inicio / home"]);

/** Drop home/Inicio crumbs — site logo covers that hop (moto125 product chrome). */
export function normalizeCatalogBreadcrumbs(
  items?: BreadcrumbItem[] | null,
): BreadcrumbItem[] {
  if (!items?.length) return [];
  return items.filter((item) => {
    const label = String(item.label ?? "")
      .trim()
      .toLowerCase();
    return label.length > 0 && !HOME_LABELS.has(label);
  });
}
