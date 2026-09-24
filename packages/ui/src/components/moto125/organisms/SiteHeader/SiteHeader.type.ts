import type { NavMenuItem } from "../header/navModel.js";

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
  id?: string;
};
