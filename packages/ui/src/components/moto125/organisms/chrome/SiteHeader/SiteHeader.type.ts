import type { NavMenuItem } from "../../../../../moto125/nav/navModel.js";

/** Props for {@link SiteHeader}: main site header bar (desktop nav + mobile bar). */
export type SiteHeaderProps = {
  siteName: string;
  logoUrl?: string | null;
  logoAlt?: string | null;
  navItems?: NavMenuItem[];
  menuOpen?: boolean;
  onOpenMenu?: () => void;
  onSearch?: (query: string) => void;
  showSearch?: boolean;
  /** Stick to top while scrolling (default true). */
  sticky?: boolean;
  className?: string;
  /** DOM id for scroll observers (default `main-header`). */
  id?: string;
};
