import type { NavMenuItem } from "../../../../../moto125/nav/navModel.js";
import type { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import type { Overlay } from "../../../../generic/atoms/feedback/Overlay/Overlay.js";
import type { Button } from "../../../../generic/atoms/actions/Button/Button.js";
import type { Anchor } from "../../../../generic/atoms/actions/Anchor/Anchor.js";
import type { HeaderBrand } from "../../../molecules/chrome/HeaderBrand/HeaderBrand.js";

/** Props for {@link MobileDrawer}: full-screen mobile navigation drawer. */
export type MobileDrawerOwnProps = {
  open: boolean;
  onClose: () => void;
  siteName: string;
  logoUrl?: string | null;
  logoAlt?: string | null;
  items: NavMenuItem[];
  searchHref?: string;
};

export type MobileDrawerProps = MobileDrawerOwnProps;
