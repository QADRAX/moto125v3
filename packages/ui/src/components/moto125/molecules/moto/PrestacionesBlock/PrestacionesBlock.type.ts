import type { ArticlePrestaciones } from "@moto125/domain-types";
import type { UiMessages } from "../../../../../messages/types.js";

/** Copy for {@link PrestacionesBlock}, passed down by the parent organism. */
export type PrestacionesLabels = Pick<
  UiMessages["prestaciones"],
  "title" | "labels"
> & {
  /** Fallback for empty values (`m.common.noData`). */
  noData: string;
};

/**
 * Props for {@link PrestacionesBlock}: moto125 bench-test metrics table/cards.
 */
export type PrestacionesBlockOwnProps = {
  prestaciones: ArticlePrestaciones | Record<string, string | undefined | null>;
  labels: PrestacionesLabels;
};

export type PrestacionesBlockProps = PrestacionesBlockOwnProps;
