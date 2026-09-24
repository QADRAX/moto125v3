import type { Company } from "@moto125/domain-types";
import type { Sx } from "../../../../../utils/sx.js";
import type { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import type { Image } from "../../../../generic/atoms/media/Image/Image.js";
import type { Heading } from "../../../../generic/atoms/typography/Heading/Heading.js";
import type { Anchor } from "../../../../generic/atoms/actions/Anchor/Anchor.js";
import type { Markdown } from "../../../../generic/organisms/content/Markdown/Markdown.js";
import type { CreateSlotsAndSlotProps } from "../../../../../types/slots.js";

type BrandHeaderSlotMap = {
  root: typeof Box;
  logo: typeof Image;
  content: typeof Box;
  title: typeof Heading;
  link: typeof Anchor;
  description: typeof Markdown;
};

export type BrandHeaderOwnProps = {
  company: Company;
  className?: string;
  sx?: Sx;
};

export type BrandHeaderProps = BrandHeaderOwnProps &
  CreateSlotsAndSlotProps<BrandHeaderSlotMap>;
