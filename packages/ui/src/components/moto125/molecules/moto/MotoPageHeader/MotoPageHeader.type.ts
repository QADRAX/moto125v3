import type { Moto } from "@moto125/domain-types";
import type { Box } from "../../../../shared/atoms/layout/Box/Box.js";
import type { Heading } from "../../../../shared/atoms/typography/Heading/Heading.js";
import type { Text } from "../../../../shared/atoms/typography/Text/Text.js";
import type { Image } from "../../../../shared/atoms/media/Image/Image.js";
import type { Anchor } from "../../../../shared/atoms/actions/Anchor/Anchor.js";

export type MotoPageHeaderOwnProps = {
  moto: Moto;
};

export type MotoPageHeaderProps = MotoPageHeaderOwnProps;
