
/** Normalized card payload for moto125 media tiles. */
export type MediaCardItem = {
  href: string;
  title: string;
  imageUrl?: string;
  imageAlt?: string;
  /** Subtitle / date line under the title. */
  meta?: string;
  /** Article type (or similar) shown next to meta. */
  badgeLabel?: string;
};

export type MediaCardAppearance = "editorial" | "featured" | "catalog";

/**
 * Props for {@link MediaCard}.
 * - `editorial`: stacked image + copy (article grids).
 * - `featured`: overlay copy on image (home hero / rail).
 * - `catalog`: catalog chrome for brand logos.
 */
export type MediaCardOwnProps = {
  item: MediaCardItem;
  appearance?: MediaCardAppearance;
  /**
   * Size token. Featured uses `hero` | `small`; editorial uses `medium` | `large`.
   * Catalog ignores size for media height (fixed logo slot).
   */
  size?: "small" | "medium" | "large" | "hero";
  /** @deprecated Use `appearance`. Kept for call-site compatibility. */
  variant?: "elevation" | "outlined" | "flat";
  /** @deprecated Use `appearance="catalog"` instead of `layout="logo"`. */
  layout?: "media" | "logo";
};

export type MediaCardProps = MediaCardOwnProps;
