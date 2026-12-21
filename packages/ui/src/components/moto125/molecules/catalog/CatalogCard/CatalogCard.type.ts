import type { CardStamp } from "../../../../../moto125/utils/cardLinks.js";

/**
 * How the image sits in the 16:9 media box:
 * - `cover`: photo fills the box (motos).
 * - `logo`: centered contained logo; grey placeholder when missing (brands).
 * - `icon`: centered small contained illustration (taxonomy classes/types).
 */
export type CatalogCardImageFit = "cover" | "logo" | "icon";

/** Props for {@link CatalogCard}: catalog tile chrome (media + title bar). */
export type CatalogCardOwnProps = {
  href: string;
  /** Accessible name of the whole-card link. */
  ariaLabel: string;
  title: string;
  /** Heading level of the title (default 4). */
  titleLevel?: 3 | 4;
  /** Short trailing text in the title bar (e.g. year). */
  titleSuffix?: string;
  imageUrl?: string;
  imageAlt?: string;
  imageFit?: CatalogCardImageFit;
  /** Top-left media badge (price, count, type). */
  badge?: string;
  /** The badge is a price: larger. */
  priceBadge?: boolean;
  /** Top-right media badge. */
  cornerBadge?: string;
  /** Seal over the top right that is a link of its own (tested motos). */
  stamp?: CardStamp;
};

export type CatalogCardProps = CatalogCardOwnProps;
