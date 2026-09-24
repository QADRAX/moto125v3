import type { NavMenuItem } from "../header/navModel.js";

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
