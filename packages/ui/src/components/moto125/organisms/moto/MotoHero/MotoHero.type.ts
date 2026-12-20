import type { Moto } from "@moto125/domain-types";

export type MotoHeroOwnProps = {
  moto: Moto;
  /** Sibling generations (same modelName + brand). */
  generations?: Moto[];
  /** Comparator with this moto; only when it has figures to compare. */
  compareHref?: string;
  /** Preserves inbound catalog filters on internal links. */
  hrefQuery?: Record<string, string>;
};

export type MotoHeroProps = MotoHeroOwnProps;
