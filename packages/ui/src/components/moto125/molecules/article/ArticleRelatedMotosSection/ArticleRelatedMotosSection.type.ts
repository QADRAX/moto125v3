import type * as React from "react";
import type { Moto } from "@moto125/domain-types";
import type { ArticleMotoSheetLabels } from "../ArticleMotoSheet/ArticleMotoSheet.type.js";

export type ArticleRelatedMotosSectionOwnProps = {
  motos: Moto[];
  heading: string;
  /** Copy of the sheet shown when there is only one. */
  sheetLabels: ArticleMotoSheetLabels;
  Link: React.ElementType;
};

export type ArticleRelatedMotosSectionProps =
  ArticleRelatedMotosSectionOwnProps;
