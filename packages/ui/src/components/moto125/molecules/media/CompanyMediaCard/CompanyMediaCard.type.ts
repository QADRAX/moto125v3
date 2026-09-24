import type { Company } from "@moto125/domain-types";
import type { MediaCardProps } from "../MediaCard/MediaCard.type.js";

/** Props for {@link CompanyMediaCard}: {@link MediaCard} bound to a `Company`. */
export type CompanyMediaCardOwnProps = {
  company: Company;
};

export type CompanyMediaCardProps = CompanyMediaCardOwnProps &
  Omit<MediaCardProps, "item" | "slots" | "slotProps">;
