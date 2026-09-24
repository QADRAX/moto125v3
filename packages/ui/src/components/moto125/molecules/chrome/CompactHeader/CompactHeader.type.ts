import type { NavMenuItem } from "../../../../../moto125/nav/navModel.js";
import type { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import type { HeaderBar } from "../HeaderBar/HeaderBar.js";
import type { CreateSlotsAndSlotProps } from "../../../../../types/slots.js";

type CompactHeaderSlotMap = {
  root: typeof Box;
  bar: typeof HeaderBar;
};

/**
 * Props for {@link CompactHeader}: fixed bar toggled via `body.show-compact-header`.
 */
export type CompactHeaderOwnProps = {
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

export type CompactHeaderProps = CompactHeaderOwnProps &
  CreateSlotsAndSlotProps<CompactHeaderSlotMap>;
