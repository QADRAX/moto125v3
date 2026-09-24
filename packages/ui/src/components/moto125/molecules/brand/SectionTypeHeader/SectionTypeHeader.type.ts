import type { Sx } from "../../../../../utils/sx.js";

export type SectionTypeHeaderOwnProps = {
  icon?: string;
  label: string;
  count: number;
  href: string;
  className?: string;
  sx?: Sx;
};

export type SectionTypeHeaderProps = SectionTypeHeaderOwnProps;
