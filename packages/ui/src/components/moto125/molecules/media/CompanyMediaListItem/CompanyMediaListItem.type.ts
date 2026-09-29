import type { Company } from "@moto125/domain-types";

export type CompanyMediaListItemOwnProps = {
  company: Company;
  /** Override meta line (e.g. model counts). */
  meta?: string;
  badgeLabel?: string;
  /** Extra query params appended to the brand href (preserves catalog filters). */
  hrefQuery?: Record<string, string>;
};

export type CompanyMediaListItemProps = CompanyMediaListItemOwnProps;
