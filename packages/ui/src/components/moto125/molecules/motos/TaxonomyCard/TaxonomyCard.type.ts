import type { TaxonomyLabels } from "../../../../../moto125/utils/taxonomyLabels.js";

/** Props for {@link TaxonomyCard}: class or type explorer tile. */
export type TaxonomyCardOwnProps = {
  variant?: "class" | "type";
  name: string;
  href: string;
  imageUrl?: string | null;
  count?: number;
  /** @deprecated Not rendered by the card (kept for API compatibility). */
  subtitle?: string;
  /** Count / explore copy, passed by the parent organism. */
  labels: TaxonomyLabels;
};

export type TaxonomyCardProps = TaxonomyCardOwnProps;
