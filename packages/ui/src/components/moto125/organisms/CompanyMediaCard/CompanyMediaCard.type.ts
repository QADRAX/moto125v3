import type { Company } from "@moto125/domain-types";
import type { MediaCardProps } from "../MediaCard/MediaCard.type.js";

export type CompanyMediaCardOwnProps = {
  company: Company;
};

export type CompanyMediaCardProps = CompanyMediaCardOwnProps &
  Omit<MediaCardProps, "item">;
