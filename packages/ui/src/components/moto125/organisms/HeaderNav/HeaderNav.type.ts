import type { NavMenuItem } from "../header/navModel.js";

export type HeaderNavProps = {
  items: NavMenuItem[];
  /** Matches moto125-ui logo-only header: nav centered in the remaining row. */
  align?: "start" | "center";
  showSearch?: boolean;
  onSearch?: (query: string) => void;
  className?: string;
};
