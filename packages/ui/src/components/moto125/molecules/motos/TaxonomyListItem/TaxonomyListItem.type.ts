/** Props for {@link TaxonomyListItem}: class or type explorer row. */
export type TaxonomyListItemOwnProps = {
  variant?: "class" | "type";
  name: string;
  href: string;
  imageUrl?: string | null;
  count?: number;
  subtitle?: string;
};

export type TaxonomyListItemProps = TaxonomyListItemOwnProps;
