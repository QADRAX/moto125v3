import type { CatalogCardImageFit } from "./CatalogCard.type.js";

/** `Image` sizing per {@link CatalogCardImageFit}. */
export const CATALOG_CARD_IMAGE_PROPS = {
  cover: { fit: "cover", fullWidth: true, boxHeight: "full" },
  logo: { fit: "contain", boxMaxHeight: "70pct" },
  icon: { fit: "contain", boxMaxHeight: "md", boxWidth: "auto" },
} as const satisfies Record<CatalogCardImageFit, object>;
