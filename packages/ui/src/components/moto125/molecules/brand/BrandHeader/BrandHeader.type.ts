import type { Company } from "@moto125/domain-types";
import type { Sx } from "../../../../../utils/sx.js";

export type BrandHeaderProps = {
  company: Company;
  className?: string;
  sx?: Sx;
};
