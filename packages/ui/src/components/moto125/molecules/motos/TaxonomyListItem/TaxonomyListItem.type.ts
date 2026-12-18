import type { TaxonomyLabels } from "../../../../../moto125/utils/taxonomyLabels.js";

/** Props for {@link TaxonomyListItem}: class or type explorer row. */
export type TaxonomyListItemOwnProps = {
  variant?: "class" | "type";
  name: string;
  href: string;
  imageUrl?: string | null;
  count?: number;
  subtitle?: string;
  /** Count / explore copy, passed by the parent organism. */
  labels: TaxonomyLabels;
};

export type TaxonomyListItemProps = TaxonomyListItemOwnProps;
