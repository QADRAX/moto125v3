import type { Moto } from "@moto125/domain-types";

export type MotoMediaGridItemProps = {
  moto: Moto;
  /** Forwarded to {@link MotoMediaCard} to preserve catalog filters. */
  hrefQuery?: Record<string, string>;
};
