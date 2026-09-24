
/** Props for {@link TaxonomyCard}: class or type explorer tile. */
export type TaxonomyCardOwnProps = {
  variant?: "class" | "type";
  name: string;
  href: string;
  imageUrl?: string | null;
  count?: number;
  subtitle?: string;
};

export type TaxonomyCardProps = TaxonomyCardOwnProps;
