import type { Company } from "@moto125/domain-types";
import type { MediaCardProps } from "../MediaCard/MediaCard.type.js";

/** Props for {@link CompanyMediaCard}: {@link MediaCard} bound to a `Company`. */
export type CompanyMediaCardOwnProps = {
  company: Company;
  /** Override card meta line (e.g. model counts). */
  meta?: string;
  badgeLabel?: string;
  /** Extra query params appended to the brand href (preserves catalog filters). */
  hrefQuery?: Record<string, string>;
};

export type CompanyMediaCardProps = CompanyMediaCardOwnProps &
  Omit<MediaCardProps, "item">;
