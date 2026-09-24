import type { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import type { Button } from "../../../../generic/atoms/actions/Button/Button.js";
import type { HeaderBrand } from "../HeaderBrand/HeaderBrand.js";

/** Props for {@link MobileHeaderBar}: compact mobile top bar with menu control. */
export type MobileHeaderBarOwnProps = {
  siteName: string;
  logoUrl?: string | null;
  logoAlt?: string | null;
  menuOpen: boolean;
  onOpenMenu: () => void;
  className?: string;
};

export type MobileHeaderBarProps = MobileHeaderBarOwnProps;
