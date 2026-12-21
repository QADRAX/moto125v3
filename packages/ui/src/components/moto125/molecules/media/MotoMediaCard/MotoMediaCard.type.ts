import type { Moto } from "@moto125/domain-types";
import type { CardStamp } from "../../../../../moto125/utils/cardLinks.js";

export type MotoMediaCardOwnProps = {
  moto: Moto;
  /** Extra query string params appended to `/moto/{id}` (preserves catalog filters). */
  hrefQuery?: Record<string, string>;
  /** Leave the brand out of the visible title on pages about one brand. */
  hideBrand?: boolean;
  /** "Probada" seal, leading to our test of the moto. */
  stamp?: CardStamp;
};

export type MotoMediaCardProps = MotoMediaCardOwnProps;
