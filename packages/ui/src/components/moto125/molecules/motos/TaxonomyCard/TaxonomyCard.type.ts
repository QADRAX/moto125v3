import type { Sx } from "../../../../../utils/sx.js";
import type { CreateSlotsAndSlotProps } from "../../../../../types/slots.js";
import type { TaxonomyCardSlotMap } from "./TaxonomyCard.styles.js";

/** Props for {@link TaxonomyCard}: class or type explorer tile. */
export type TaxonomyCardOwnProps = {
  variant?: "class" | "type";
  name: string;
  href: string;
  imageUrl?: string | null;
  count?: number;
  subtitle?: string;
  className?: string;
  sx?: Sx;
};

export type TaxonomyCardProps = TaxonomyCardOwnProps &
  CreateSlotsAndSlotProps<TaxonomyCardSlotMap>;
