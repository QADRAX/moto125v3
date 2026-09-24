import type { NavMenuItem } from "../../../../../moto125/nav/navModel.js";

/** Props for {@link HeaderNav}: horizontal primary navigation row. */
export type HeaderNavProps = {
  items: NavMenuItem[];
  /** Align nav links when the header is logo-only. */
  align?: "start" | "center";
  showSearch?: boolean;
  onSearch?: (query: string) => void;
  className?: string;
};
