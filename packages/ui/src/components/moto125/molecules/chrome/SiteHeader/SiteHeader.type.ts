import type { NavMenuItem } from "../../../../../moto125/nav/navModel.js";

/**
 * Props for {@link SiteHeader}: sticky main header bar.
 * Menu open state is owned by {@link SiteLayout} (or the host) with MobileDrawer.
 */
export type SiteHeaderOwnProps = {
  /** Site display name (brand / logo alt fallback). */
  siteName: string;
  /** Logo image URL. */
  logoUrl?: string | null;
  /** Logo alt text. */
  logoAlt?: string | null;
  /** Primary navigation items for desktop nav. */
  navItems?: NavMenuItem[];
  /** Search submit handler. */
  onSearch?: (query: string) => void;
  /** Show search in the desktop header. */
  showSearch?: boolean;
  /** Stick the main header while scrolling. */
  sticky?: boolean;
  /** Whether the mobile menu is open (hamburger aria). */
  menuOpen?: boolean;
  /** Opens the mobile drawer. */
  onOpenMenu?: () => void;
};

export type SiteHeaderProps = SiteHeaderOwnProps;
