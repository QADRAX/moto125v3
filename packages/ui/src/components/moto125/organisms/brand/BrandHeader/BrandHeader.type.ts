import type { Company } from "@moto125/domain-types";
import type { Box } from "../../../../shared/atoms/layout/Box/Box.js";
import type { Image } from "../../../../shared/atoms/media/Image/Image.js";
import type { Heading } from "../../../../shared/atoms/typography/Heading/Heading.js";
import type { Anchor } from "../../../../shared/atoms/actions/Anchor/Anchor.js";
import type { Markdown } from "../../../../shared/organisms/content/Markdown/Markdown.js";

export type BrandHeaderOwnProps = {
  company: Company;
};

export type BrandHeaderProps = BrandHeaderOwnProps;
