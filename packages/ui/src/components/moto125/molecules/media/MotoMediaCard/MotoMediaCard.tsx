import { CatalogCard } from "../../catalog/CatalogCard/CatalogCard.js";
import { motoCatalogCardProps } from "./MotoMediaCard.utils.js";
import type { MotoMediaCardProps } from "./MotoMediaCard.type.js";

/**
 * Catalog moto card — {@link CatalogCard} with price badge and year suffix.
 * Title truncates; year stays visible as end adornment.
 */
export function MotoMediaCard({
  moto,
  hrefQuery,
  hideBrand,
  stamp,
}: MotoMediaCardProps) {
  return (
    <CatalogCard
      {...motoCatalogCardProps(moto, hrefQuery, hideBrand)}
      stamp={stamp}
    />
  );
}
