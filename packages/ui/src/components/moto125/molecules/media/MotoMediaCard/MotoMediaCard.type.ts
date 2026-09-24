import type { Moto } from "@moto125/domain-types";

export type MotoMediaCardOwnProps = {
  moto: Moto;
  /** Extra query string params appended to `/moto/{id}` (preserves catalog filters). */
  hrefQuery?: Record<string, string>;
};

export type MotoMediaCardProps = MotoMediaCardOwnProps;
