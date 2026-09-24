import type { Article } from "@moto125/domain-types";
import type { Sx } from "../../../../../utils/sx.js";
import type { Anchor } from "../../../../generic/atoms/actions/Anchor/Anchor.js";
import type { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import type { Image } from "../../../../generic/atoms/media/Image/Image.js";
import type { Heading } from "../../../../generic/atoms/typography/Heading/Heading.js";
import type { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import type { Badge } from "../../../../generic/atoms/feedback/Badge/Badge.js";
import type { CreateSlotsAndSlotProps } from "../../../../../types/slots.js";

type RelatedArticleRowSlotMap = {
  root: typeof Anchor;
  mediaWrap: typeof Box;
  media: typeof Image;
  content: typeof Box;
  title: typeof Heading;
  badge: typeof Badge;
  date: typeof Text;
};

export type RelatedArticleRowOwnProps = {
  article: Article;
  className?: string;
  sx?: Sx;
};

export type RelatedArticleRowProps = RelatedArticleRowOwnProps &
  CreateSlotsAndSlotProps<RelatedArticleRowSlotMap>;
