import type { Moto } from "@moto125/domain-types";

export type MotoMediaListItemOwnProps = {
  moto: Moto;
  /** Preserve catalog filters on the moto detail link. */
  hrefQuery?: Record<string, string>;
};

export type MotoMediaListItemProps = MotoMediaListItemOwnProps;
