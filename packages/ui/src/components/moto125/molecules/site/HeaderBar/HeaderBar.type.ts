import type { NavMenuItem } from "../../../../../moto125/nav/navModel.js";
import type { UiLinkComponent } from "../../../../../types/link.js";
import type { HeaderSearchLabels } from "../HeaderSearch/HeaderSearch.type.js";
import type { NavDropdownLabels } from "../NavDropdown/NavDropdown.type.js";
import type { MobileHeaderBarLabels } from "../MobileHeaderBar/MobileHeaderBar.type.js";

/**
 * Props for {@link HeaderBar}: shared desktop nav + mobile bar content
 * used by {@link SiteHeader}.
 */
export type HeaderBarOwnProps = {
  /** Site display name (brand / logo alt fallback). */
  siteName: string;
  /** Logo image URL. */
  logoUrl?: string | null;
  /** Logo alt text. */
  logoAlt?: string | null;
  /** Primary navigation items. */
  navItems?: NavMenuItem[];
  /** Whether the mobile menu is open (drives hamburger aria state). */
  menuOpen?: boolean;
  /** Opens the mobile drawer. */
  onOpenMenu?: () => void;
  /** Opens the search dialog. */
  onOpenSearch?: () => void;
  searchOpen?: boolean;
  /** Show search control in the desktop nav. */
  showSearch?: boolean;
  /** Host link component (default `<a>`). */
  Link?: UiLinkComponent;
  searchLabels: HeaderSearchLabels;
  navLabels: NavDropdownLabels;
  mobileLabels: MobileHeaderBarLabels;
};

export type HeaderBarProps = HeaderBarOwnProps;
