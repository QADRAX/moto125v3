import type { Moto } from "@moto125/domain-types";
import type { Sx } from "../../../../../utils/sx.js";
import type { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import type { Heading } from "../../../../generic/atoms/typography/Heading/Heading.js";
import type { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import type { Image } from "../../../../generic/atoms/media/Image/Image.js";
import type { Anchor } from "../../../../generic/atoms/actions/Anchor/Anchor.js";
import type { CreateSlotsAndSlotProps } from "../../../../../types/slots.js";

type MotoPageHeaderSlotMap = {
  root: typeof Box;
  title: typeof Heading;
  companyRow: typeof Box;
  companyLogoLink: typeof Anchor;
  companyLogo: typeof Image;
  companyLink: typeof Anchor;
  heroImage: typeof Image;
  description: typeof Text;
};

export type MotoPageHeaderOwnProps = {
  moto: Moto;
  className?: string;
  sx?: Sx;
};

export type MotoPageHeaderProps = MotoPageHeaderOwnProps &
  CreateSlotsAndSlotProps<MotoPageHeaderSlotMap>;
