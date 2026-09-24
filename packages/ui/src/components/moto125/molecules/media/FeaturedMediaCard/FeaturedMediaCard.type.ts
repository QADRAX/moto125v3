import type { Sx } from "../../../../../utils/sx.js";

/** Featured tile payload (hero or grid cell on home). */
export type FeaturedMediaItem = {
  href: string;
  title: string;
  imageUrl?: string;
  imageAlt?: string;
  meta?: string;
  badgeLabel?: string;
};

/** Props for {@link FeaturedMediaCard}: large or small featured article/moto tile. */
export type FeaturedMediaCardOwnProps = {
  item: FeaturedMediaItem;
  size?: "hero" | "small";
  className?: string;
  sx?: Sx;
};

export type FeaturedMediaCardProps = FeaturedMediaCardOwnProps;
