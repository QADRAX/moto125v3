import type { NavMenuItem } from "../../../../../moto125/nav/navModel.js";
import type { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import type { Overlay } from "../../../../generic/atoms/feedback/Overlay/Overlay.js";
import type { Button } from "../../../../generic/atoms/actions/Button/Button.js";
import type { Anchor } from "../../../../generic/atoms/actions/Anchor/Anchor.js";
import type { HeaderBrand } from "../HeaderBrand/HeaderBrand.js";
import type { CreateSlotsAndSlotProps } from "../../../../../types/slots.js";

type MobileDrawerSlotMap = {
  root: typeof Box;
  backdrop: typeof Overlay;
  toolbar: typeof Box;
  brand: typeof HeaderBrand;
  closeButton: typeof Button;
  nav: typeof Box;
  searchLink: typeof Anchor;
  navLink: typeof Anchor;
};

/** Props for {@link MobileDrawer}: full-screen mobile navigation drawer. */
export type MobileDrawerOwnProps = {
  open: boolean;
  onClose: () => void;
  siteName: string;
  logoUrl?: string | null;
  logoAlt?: string | null;
  items: NavMenuItem[];
  searchHref?: string;
  className?: string;
};

export type MobileDrawerProps = MobileDrawerOwnProps &
  CreateSlotsAndSlotProps<MobileDrawerSlotMap>;
