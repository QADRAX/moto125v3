import type { NavMenuItem } from "../../../../../moto125/nav/navModel.js";

/**
 * Props for {@link CompactHeader}: fixed bar toggled via `body.show-compact-header`.
 */
export type CompactHeaderProps = {
  siteName: string;
  logoUrl?: string | null;
  logoAlt?: string | null;
  navItems?: NavMenuItem[];
  menuOpen?: boolean;
  onOpenMenu?: () => void;
  onSearch?: (query: string) => void;
  showSearch?: boolean;
  className?: string;
};
