import type { Company } from "@moto125/domain-types";
import type { BreadcrumbItem } from "../../../../generic/molecules/navigation/Breadcrumbs/Breadcrumbs.type.js";
import type { Sx } from "../../../../../utils/sx.js";

/** Props for {@link BrandsListView}. */
export type BrandsListViewProps = {
  companies: Company[];
  breadcrumbs?: BreadcrumbItem[];
  searchQuery?: string;
  onSearchQueryChange?: (q: string) => void;
  className?: string;
  sx?: Sx;
};
