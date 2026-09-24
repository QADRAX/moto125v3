
/** Normalized card payload for moto125 media tiles. */
export type MediaCardItem = {
  href: string;
  title: string;
  imageUrl?: string;
  imageAlt?: string;
  meta?: string;
  badgeLabel?: string;
};

/**
 * Props for {@link MediaCard}: linked card for articles, motos, or brands.
 */
export type MediaCardOwnProps = {
  item: MediaCardItem;
  variant?: "elevation" | "outlined" | "flat";
  layout?: "media" | "logo";
  size?: "small" | "medium" | "large";
};

export type MediaCardProps = MediaCardOwnProps;
