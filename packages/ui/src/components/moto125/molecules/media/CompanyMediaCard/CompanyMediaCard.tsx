import { MediaCard } from "../MediaCard/MediaCard.js";
import { mapCompanyToMediaCardItem } from "../../../../../moto125/mappers/mediaCardMappers.js";
import { catalogHref } from "../../../../../utils/catalog/searchParams.js";
import type { CompanyMediaCardProps } from "./CompanyMediaCard.type.js";

export function CompanyMediaCard({
  company,
  layout = "logo",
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
