import type * as React from "react";
import type { Moto } from "@moto125/domain-types";
import type { MotoKeyFactsLabels } from "../../moto/MotoKeyFacts/MotoKeyFacts.type.js";

export type ArticleMotoSheetLabels = {
  /** Where the panel leads. */
  ficha: string;
  facts: MotoKeyFactsLabels;
};

/** Props for {@link ArticleMotoSheet}: the moto an article is about. */
export type ArticleMotoSheetOwnProps = {
  moto: Moto;
  labels: ArticleMotoSheetLabels;
  Link: React.ElementType;
};

export type ArticleMotoSheetProps = ArticleMotoSheetOwnProps;
