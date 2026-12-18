import type { NavMenuItem } from "../../../../../moto125/nav/navModel.js";
import type { UiLinkComponent } from "../../../../../types/link.js";
import type { HeaderSearchLabels } from "../HeaderSearch/HeaderSearch.type.js";
import type { NavDropdownLabels } from "../NavDropdown/NavDropdown.type.js";
import type { MobileHeaderBarLabels } from "../MobileHeaderBar/MobileHeaderBar.type.js";

/**
 * Props for {@link SiteHeader}: sticky main header bar (desktop nav + mobile bar).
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
  /** Opens the search dialog. */
  onOpenSearch?: () => void;
  searchOpen?: boolean;
  /** Show search in the desktop header. */
  showSearch?: boolean;
  /** Stick the main header while scrolling. */
  sticky?: boolean;
  /** Whether the mobile menu is open (hamburger aria). */
  menuOpen?: boolean;
  /** Opens the mobile drawer. */
  onOpenMenu?: () => void;
  /** DOM id for the header landmark (default `main-header`). */
  id?: string;
  /** Host link component (default `<a>`). */
  Link?: UiLinkComponent;
  searchLabels: HeaderSearchLabels;
  navLabels: NavDropdownLabels;
  mobileLabels: MobileHeaderBarLabels;
};

export type SiteHeaderProps = SiteHeaderOwnProps;
