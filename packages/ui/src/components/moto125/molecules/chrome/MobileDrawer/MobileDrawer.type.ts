import type { NavMenuItem } from "../../../../../moto125/nav/navModel.js";

/** Props for {@link MobileDrawer}: full-screen mobile navigation drawer. */
export type MobileDrawerProps = {
  open: boolean;
  onClose: () => void;
  siteName: string;
  logoUrl?: string | null;
  logoAlt?: string | null;
  items: NavMenuItem[];
  searchHref?: string;
  className?: string;
};
