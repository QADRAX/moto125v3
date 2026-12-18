import { CatalogCard } from "../../catalog/CatalogCard/CatalogCard.js";
import { EditorialMediaCard } from "../EditorialMediaCard/EditorialMediaCard.js";
import { FeaturedMediaCard } from "../FeaturedMediaCard/FeaturedMediaCard.js";
import {
  catalogCardProps,
  editorialSize,
  featuredSize,
  resolveAppearance,
} from "./MediaCard.utils.js";
import type { MediaCardProps } from "./MediaCard.type.js";

/**
 * Media tile dispatcher — editorial (stacked), featured (overlay) or catalog
 * (logo). Prefer the specific card when the appearance is fixed.
 */
export function MediaCard({
  item,
  appearance: appearanceProp,
  variant = "flat",
  layout = "media",
  size = "medium",
}: MediaCardProps) {
  const appearance = resolveAppearance(appearanceProp, layout);

  return appearance === "catalog" ? (
    <CatalogCard {...catalogCardProps(item)} />
  ) : appearance === "featured" ? (
    <FeaturedMediaCard item={item} size={featuredSize(size)} />
  ) : (
    <EditorialMediaCard
      item={item}
      size={editorialSize(size)}
      variant={variant}
    />
  );
}
