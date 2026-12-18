import { taxonomyCountLabel } from "../../../../../moto125/utils/taxonomyLabels.js";
import { CatalogCard } from "../../catalog/CatalogCard/CatalogCard.js";
import type { TaxonomyCardProps } from "./TaxonomyCard.type.js";

/** Class/type taxonomy card — {@link CatalogCard} with a model-count badge. */
export function TaxonomyCard({
  name,
  href,
  imageUrl,
  count,
  labels,
}: TaxonomyCardProps) {
  const countLabel = taxonomyCountLabel(count, labels);

  return (
    <CatalogCard
      href={href}
      ariaLabel={`${name} — ${countLabel}`}
      title={name}
      imageUrl={imageUrl ?? undefined}
      imageFit="icon"
      badge={countLabel}
    />
  );
}
