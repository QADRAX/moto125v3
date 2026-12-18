export type OutlineLabelMotionDirection = "up" | "down";

export type ArticleOutlineDockLabelOwnProps = {
  /** Visible section label (already resolved for the active outline item). */
  text: string;
  /** Index of the active outline item — drives slide direction. */
  index: number;
};

export type ArticleOutlineDockLabelProps = ArticleOutlineDockLabelOwnProps;
