import type { Moto } from "@moto125/domain-types";
import { buildMotoFacetOptions } from "../../../../../utils/catalog/facets.js";
import { filterMotos } from "../../../../../utils/catalog/filterMotos.js";
import { catalogSlug } from "../../../../../utils/catalog/normalize.js";
import { resolveQueryAvailability } from "../../../../../utils/catalog/resolveAvailability.js";
import { hasActiveMotoFilters } from "../../../../../utils/catalog/searchParams.js";
import type {
  FacetOption,
  MotoCatalogQuery,
} from "../../../../../utils/catalog/types.js";

export type BrandModels = {
  onSale: Moto[];
  discontinued: Moto[];
  /** First chip row: Moto / Scooter. Empty when the brand has one class. */
  classes: FacetOption[];
  /** Class whose types are listed; undefined while browsing everything. */
  activeClass?: string;
  /** Second chip row: types of `activeClass`. */
  types: FacetOption[];
  /** Count of the "all" chip. */
  allCount: number;
  /** Discontinued models the toggle reveals; 0 hides the toggle. */
  discontinuedCount: number;
  showsDiscontinued: boolean;
  /** A filter without a control here (motor, año, precio, texto) is applied. */
  hasInheritedFilters: boolean;
};

/** "Moto naked" → "Naked" when listed under its class. */
export function shortTypeLabel(label: string, classLabel?: string): string {
  const prefix = `${classLabel ?? ""} `.toLowerCase();
  if (!classLabel || !label.toLowerCase().startsWith(prefix)) return label;
  const rest = label.slice(prefix.length);
  return rest.charAt(0).toUpperCase() + rest.slice(1);
}

function classOfType(motos: Moto[], type?: string): string | undefined {
  if (!type) return undefined;
  const match = motos.find(
    ({ motoType }) =>
      catalogSlug(motoType?.name ?? motoType?.fullName ?? "") === type,
  );
  return catalogSlug(match?.motoType?.motoClass?.name ?? "") || undefined;
}

/** Split the brand's range for the models section. */
export function selectBrandModels(
  motos: Moto[],
  query: MotoCatalogQuery,
  popularityByMotoId?: Record<string, number>,
): BrandModels {
  const anyOnSale = motos.some((moto) => moto.active);
  const { includeActive, includeHistorical } = resolveQueryAvailability(query);
  // A brand with nothing on sale shows its past models instead of a blank list.
  const showsDiscontinued = !anyOnSale || includeHistorical || !includeActive;
  const effective: MotoCatalogQuery = anyOnSale
    ? query
    : { ...query, includeActive: true, includeHistorical: true };

  const visible = filterMotos(motos, effective, { popularityByMotoId });
  const anyType = { ...effective, tipos: undefined, clases: undefined };
  const allClasses = buildMotoFacetOptions(motos, anyType).clases;
  const activeClass =
    query.clases?.[0] ??
    classOfType(motos, query.tipos?.[0]) ??
    (allClasses.length === 1 ? allClasses[0]!.value : undefined);
  const classLabel = allClasses.find((c) => c.value === activeClass)?.label;
  const types = activeClass
    ? buildMotoFacetOptions(motos, { ...anyType, clases: [activeClass] }).tipos
    : [];

  return {
    onSale: visible.filter((moto) => moto.active),
    discontinued: visible.filter((moto) => !moto.active),
    classes: allClasses.length > 1 ? allClasses : [],
    activeClass,
    types: types.map((type) => ({
      ...type,
      label: shortTypeLabel(type.label, classLabel),
    })),
    allCount: filterMotos(motos, anyType).length,
    discontinuedCount: anyOnSale
      ? filterMotos(motos, {
          ...anyType,
          includeActive: false,
          includeHistorical: true,
        }).length
      : 0,
    showsDiscontinued,
    hasInheritedFilters: hasActiveMotoFilters({
      ...query,
      tipos: undefined,
      clases: undefined,
      sort: undefined,
      activeOnly: undefined,
      includeActive: true,
      includeHistorical: false,
    }),
  };
}
