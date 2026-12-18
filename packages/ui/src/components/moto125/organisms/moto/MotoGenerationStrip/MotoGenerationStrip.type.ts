import type { Moto } from "@moto125/domain-types";

/** Props for {@link MotoGenerationStrip}. */
export type MotoGenerationStripOwnProps = {
  current: Moto;
  generations: Moto[];
  /** Preserves catalog filters on generation links. */
  hrefQuery?: Record<string, string>;
};

export type MotoGenerationStripProps = MotoGenerationStripOwnProps;
