import type { Article } from "@moto125/domain-types";
import type { Sx } from "../../../../../utils/sx.js";
import type { Container } from "../../../../generic/atoms/layout/Container/Container.js";
import type { Heading } from "../../../../generic/atoms/typography/Heading/Heading.js";
import type { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import type { TextField } from "../../../../generic/atoms/forms/TextField/TextField.js";
import type { Button } from "../../../../generic/atoms/actions/Button/Button.js";
import type { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import type { SearchResultRow } from "../../../molecules/search/SearchResultRow/SearchResultRow.js";
import type { Pagination } from "../../../../generic/molecules/navigation/Pagination/Pagination.js";
import type { CreateSlotsAndSlotProps } from "../../../../../types/slots.js";

export type SearchResultItem = {
  article: Article;
  snippetHtml?: string;
};

type SearchViewSlotMap = {
  root: typeof Container;
  title: typeof Heading;
  form: typeof Box;
  searchField: typeof TextField;
  submit: typeof Button;
  summary: typeof Text;
  resultsList: typeof Box;
  resultRow: typeof SearchResultRow;
  pagination: typeof Pagination;
};

export type SearchViewOwnProps = {
  query: string;
  results: SearchResultItem[];
  total: number;
  rangeStart: number;
  formAction?: string;
  pagination?: {
    page: number;
    totalPages: number;
    hrefForPage: (p: number) => string;
  };
  className?: string;
  sx?: Sx;
};

export type SearchViewProps = SearchViewOwnProps &
  CreateSlotsAndSlotProps<SearchViewSlotMap>;
