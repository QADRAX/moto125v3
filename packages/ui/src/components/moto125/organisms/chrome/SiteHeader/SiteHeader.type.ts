import type { NavMenuItem } from "../../../../../moto125/nav/navModel.js";
import type { CreateSlotsAndSlotProps } from "../../../../../types/slots.js";
import type { SiteHeaderSlotMap } from "./SiteHeader.styles.js";

/**
 * Props for {@link SiteHeader}: main header bar + mobile drawer (shared menu state).
 */
export type SiteHeaderOwnProps = {
  /** Site display name (brand / logo alt fallback). */
  siteName: string;
  /** Logo image URL. */
  logoUrl?: string | null;
  /** Logo alt text. */
  logoAlt?: string | null;
  /** Primary navigation items for desktop nav and mobile drawer. */
  navItems?: NavMenuItem[];
  /** Search submit handler. */
  onSearch?: (query: string) => void;
  /** Show search in the desktop header. */
  showSearch?: boolean;
  /** Stick the main header while scrolling. */
  sticky?: boolean;
  className?: string;
};

export type SiteHeaderProps = SiteHeaderOwnProps &
  CreateSlotsAndSlotProps<SiteHeaderSlotMap>;
