import type { Article } from "@moto125/domain-types";
import type { Sx } from "../../../../../utils/sx.js";
import type { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import type { SectionHeader } from "../../../../generic/molecules/content/SectionHeader/SectionHeader.js";
import type { Button } from "../../../../generic/atoms/actions/Button/Button.js";
import type { RelatedArticleRow } from "../RelatedArticleRow/RelatedArticleRow.js";
import type { CreateSlotsAndSlotProps } from "../../../../../types/slots.js";

type RelatedArticlesListSlotMap = {
  root: typeof Box;
  header: typeof SectionHeader;
  list: typeof Box;
  row: typeof RelatedArticleRow;
  loadMore: typeof Button;
};

export type RelatedArticlesListOwnProps = {
  articles?: Article[] | null;
  title?: string;
  limit?: number;
  batchSize?: number;
  className?: string;
  sx?: Sx;
};

export type RelatedArticlesListProps = RelatedArticlesListOwnProps &
  CreateSlotsAndSlotProps<RelatedArticlesListSlotMap>;
