import type * as React from "react";
import type { Company } from "@moto125/domain-types";
import type { ArticleBrandSheetLabels } from "../ArticleBrandSheet/ArticleBrandSheet.type.js";

export type ArticleRelatedCompaniesSectionOwnProps = {
  companies: Company[];
  heading: string;
  /** Copy of the sheet shown when there is only one. */
  sheetLabels: ArticleBrandSheetLabels;
  Link: React.ElementType;
};

export type ArticleRelatedCompaniesSectionProps =
  ArticleRelatedCompaniesSectionOwnProps;
