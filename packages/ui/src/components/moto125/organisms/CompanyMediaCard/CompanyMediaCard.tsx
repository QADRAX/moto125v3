import { MediaCard } from "../../../generic/organisms/MediaCard/MediaCard.js";
import { mapCompanyToMediaCardItem } from "../../mappers/mediaCardMappers.js";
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
