import type { NavMenuItem } from "../../../../../moto125/nav/navModel.js";

/**
 * Props for {@link SiteChrome}: sticky header + mobile drawer (no page children).
 */
export type SiteChromeProps = {
  siteName: string;
  logoUrl?: string | null;
  logoAlt?: string | null;
  navItems?: NavMenuItem[];
  onSearch?: (query: string) => void;
  showSearch?: boolean;
  sticky?: boolean;
  className?: string;
};
