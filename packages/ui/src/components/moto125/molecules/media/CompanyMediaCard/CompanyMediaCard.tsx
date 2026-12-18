import { MediaCard } from "../MediaCard/MediaCard.js";
import { mapCompanyToMediaCardItem } from "../../../../../moto125/mappers/mediaCardMappers.js";
import { catalogHref } from "../../../../../utils/catalog/searchParams.js";
import type { CompanyMediaCardProps } from "./CompanyMediaCard.type.js";

/** Brand logo tile — {@link MediaCard} with `appearance="catalog"`. */
export function CompanyMediaCard({
  company,
  appearance = "catalog",
  layout,
  meta,
  badgeLabel,
  hrefQuery,
  ...mediaCardProps
}: CompanyMediaCardProps) {
  const item = mapCompanyToMediaCardItem(company);
  const href = hrefQuery ? catalogHref(item.href, hrefQuery) : item.href;
  return (
    <MediaCard
      {...mediaCardProps}
      appearance={layout === "logo" ? "catalog" : appearance}
      layout={layout}
      item={{
        ...item,
        href,
        ...(meta !== undefined ? { meta } : null),
        ...(badgeLabel !== undefined ? { badgeLabel } : null),
      }}
    />
  );
}
