import { MediaCard } from "../MediaCard/MediaCard.js";
import { mapCompanyToMediaCardItem } from "../../../../../moto125/mappers/mediaCardMappers.js";
import type { CompanyMediaCardProps } from "./CompanyMediaCard.type.js";

export function CompanyMediaCard({
  company,
  layout = "logo",
  ...mediaCardProps
}: CompanyMediaCardProps) {
  return (
    <MediaCard
      {...mediaCardProps}
      layout={layout}
      item={mapCompanyToMediaCardItem(company)}
    />
  );
}
