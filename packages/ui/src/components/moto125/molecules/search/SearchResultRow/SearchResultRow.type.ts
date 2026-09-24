import type { Article } from "@moto125/domain-types";
import type { Sx } from "../../../../../utils/sx.js";
import type { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import type { Anchor } from "../../../../generic/atoms/actions/Anchor/Anchor.js";
import type { Image } from "../../../../generic/atoms/media/Image/Image.js";
import type { Heading } from "../../../../generic/atoms/typography/Heading/Heading.js";
import type { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import type { CreateSlotsAndSlotProps } from "../../../../../types/slots.js";

type SearchResultRowSlotMap = {
  root: typeof Box;
  link: typeof Anchor;
  media: typeof Image;
  content: typeof Box;
  title: typeof Heading;
  snippet: typeof Text;
  date: typeof Text;
};

export type SearchResultRowOwnProps = {
  article: Article;
  snippetHtml?: string;
  className?: string;
  sx?: Sx;
};

export type SearchResultRowProps = SearchResultRowOwnProps &
  CreateSlotsAndSlotProps<SearchResultRowSlotMap>;
