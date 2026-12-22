import type * as React from "react";
import type { Company } from "@moto125/domain-types";

export type ArticleBrandSheetLabels = {
  /** Where the panel leads. */
  ficha: string;
};

/** Props for {@link ArticleBrandSheet}: the brand an article is about. */
export type ArticleBrandSheetOwnProps = {
  company: Company;
  labels: ArticleBrandSheetLabels;
  Link: React.ElementType;
};

export type ArticleBrandSheetProps = ArticleBrandSheetOwnProps;
