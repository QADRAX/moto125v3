import type { NavMenuItem } from "../../../../../moto125/nav/navModel.js";
import type { CreateSlotsAndSlotProps } from "../../../../../types/slots.js";
import type { HeaderBarSlotMap } from "./HeaderBar.styles.js";

/**
 * Props for {@link HeaderBar}: shared desktop nav + mobile bar content
 * used by {@link MainHeader} and {@link CompactHeader}.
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
  /** Search submit handler. */
  onSearch?: (query: string) => void;
  /** Show search control in the desktop nav. */
  showSearch?: boolean;
  className?: string;
};

export type HeaderBarProps = HeaderBarOwnProps &
  CreateSlotsAndSlotProps<HeaderBarSlotMap>;
