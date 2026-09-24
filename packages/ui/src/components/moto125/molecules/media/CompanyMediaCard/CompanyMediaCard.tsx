import { MediaCard } from "../MediaCard/MediaCard.js";
import { mapCompanyToMediaCardItem } from "../../../../../moto125/mappers/mediaCardMappers.js";
import type { CompanyMediaCardProps } from "./CompanyMediaCard.type.js";

export function CompanyMediaCard({
  company,
  layout = "logo",
  meta,
  badgeLabel,
  ...mediaCardProps
}: CompanyMediaCardProps) {
  const item = mapCompanyToMediaCardItem(company);
  return (
    <MediaCard
      {...mediaCardProps}
      layout={layout}
      item={{
        ...item,
        ...(meta !== undefined ? { meta } : null),
        ...(badgeLabel !== undefined ? { badgeLabel } : null),
      }}
    />
  );
}
