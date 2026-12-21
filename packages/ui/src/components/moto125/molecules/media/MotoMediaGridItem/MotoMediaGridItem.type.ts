import type { Moto } from "@moto125/domain-types";
import type { CardStamp } from "../../../../../moto125/utils/cardLinks.js";

export type MotoMediaGridItemProps = {
  moto: Moto;
  /** Forwarded to {@link MotoMediaCard} to preserve catalog filters. */
  hrefQuery?: Record<string, string>;
  /** Leave the brand out of the visible title on pages about one brand. */
  hideBrand?: boolean;
  /** Seal of our test of the moto. */
  stamp?: CardStamp;
};
