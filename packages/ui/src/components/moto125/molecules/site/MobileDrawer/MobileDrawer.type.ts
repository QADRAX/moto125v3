import type { NavMenuItem } from "../../../../../moto125/nav/navModel.js";
import type { UiLinkComponent } from "../../../../../types/link.js";

/** Props for {@link MobileDrawer}: full-screen mobile navigation drawer. */
export type MobileDrawerLabels = {
  mainMenu: string;
  closeMenu: string;
  search: string;
};

export type MobileDrawerOwnProps = {
  open: boolean;
  onClose: () => void;
  siteName: string;
  logoUrl?: string | null;
  logoAlt?: string | null;
  items: NavMenuItem[];
  searchHref?: string;
  labels: MobileDrawerLabels;
  /** Host link component (default `<a>`). */
  Link?: UiLinkComponent;
};

export type MobileDrawerProps = MobileDrawerOwnProps;
