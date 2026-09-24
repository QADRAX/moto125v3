import type { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import type { Button } from "../../../../generic/atoms/actions/Button/Button.js";
import type { HeaderBrand } from "../HeaderBrand/HeaderBrand.js";
import type { CreateSlotsAndSlotProps } from "../../../../../types/slots.js";

type MobileHeaderBarSlotMap = {
  root: typeof Box;
  brand: typeof HeaderBrand;
  menuButton: typeof Button;
};

/** Props for {@link MobileHeaderBar}: compact mobile top bar with menu control. */
export type MobileHeaderBarOwnProps = {
  siteName: string;
  logoUrl?: string | null;
  logoAlt?: string | null;
  menuOpen: boolean;
  onOpenMenu: () => void;
  className?: string;
};

export type MobileHeaderBarProps = MobileHeaderBarOwnProps &
  CreateSlotsAndSlotProps<MobileHeaderBarSlotMap>;
