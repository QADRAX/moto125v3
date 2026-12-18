import type { CatalogCardProps } from "../../catalog/CatalogCard/CatalogCard.type.js";
import type { EditorialMediaCardProps } from "../EditorialMediaCard/EditorialMediaCard.type.js";
import type {
  MediaCardAppearance,
  MediaCardItem,
  MediaCardProps,
} from "./MediaCard.type.js";

/** Explicit appearance wins; legacy `layout="logo"` means catalog. */
export function resolveAppearance(
  appearance: MediaCardAppearance | undefined,
  layout: MediaCardProps["layout"],
): MediaCardAppearance {
  if (appearance) return appearance;
  return layout === "logo" ? "catalog" : "editorial";
}

/** Collapse the shared size token to the featured sizes. */
export function featuredSize(size: MediaCardProps["size"]): "hero" | "small" {
  return size === "hero" ? "hero" : "small";
}

/** Collapse the shared size token to the editorial sizes. */
export function editorialSize(
  size: MediaCardProps["size"],
): NonNullable<EditorialMediaCardProps["size"]> {
  if (size === "large" || size === "hero") return "large";
  return size === "small" ? "small" : "medium";
}

/** Brand logo tile: type badge top-left, meta (country…) top-right. */
export function catalogCardProps(item: MediaCardItem): CatalogCardProps {
  return {
    href: item.href,
    ariaLabel: item.title,
    title: item.title,
    titleLevel: 3,
    imageUrl: item.imageUrl,
    imageAlt: item.imageAlt,
    imageFit: "logo",
    badge: item.badgeLabel,
    cornerBadge: item.meta,
  };
}
