import type { NavMenuItem } from "../header/navModel.js";

export type CompactHeaderProps = {
  siteName: string;
  logoUrl?: string | null;
  logoAlt?: string | null;
  navItems?: NavMenuItem[];
  menuOpen?: boolean;
  onOpenMenu?: () => void;
  onSearch?: (query: string) => void;
  showSearch?: boolean;
  className?: string;
};
