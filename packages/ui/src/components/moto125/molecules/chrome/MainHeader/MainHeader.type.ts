import type { NavMenuItem } from "../../../../../moto125/nav/navModel.js";
import type { CreateSlotsAndSlotProps } from "../../../../../types/slots.js";
import type { MainHeaderSlotMap } from "./MainHeader.styles.js";

/**
 * Props for {@link MainHeader}: fixed/static header bar (desktop nav + mobile bar).
 * Pair with {@link MobileDrawer} via {@link SiteHeader}, or use alone when the host owns menu state.
 */
export type MainHeaderOwnProps = {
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
  /** Search submit handler; omit to hide search when `showSearch` is false. */
  onSearch?: (query: string) => void;
  /** Show search control in the desktop nav. */
  showSearch?: boolean;
  /** Stick to top while scrolling (default true). */
  sticky?: boolean;
  className?: string;
  /** DOM id for scroll observers (default `main-header`). */
  id?: string;
};

export type MainHeaderProps = MainHeaderOwnProps &
  CreateSlotsAndSlotProps<MainHeaderSlotMap>;
