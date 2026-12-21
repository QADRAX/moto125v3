import { formatMessage } from "../../../../../messages/merge.js";
import type { UiMessages } from "../../../../../messages/types.js";
import type { TypeSummary } from "../../../../../utils/compare/typeSummary.js";
import { formatMotoPrice } from "../../../../../utils/formatMotoPrice.js";

/** "31 modelos", or "1 modelo". */
export function modelCount(
  count: number,
  labels: Pick<UiMessages["compare"]["picker"], "count" | "countOne">,
): string {
  return count === 1 ? labels.countOne : formatMessage(labels.count, { count });
}

/** "desde 1990 €", when the type has a price. */
export function typeFrom(
  { minPrice }: TypeSummary,
  { home }: Pick<UiMessages, "home">,
): string | undefined {
  return minPrice
    ? formatMessage(home.types.from, { price: formatMotoPrice(minPrice) })
    : undefined;
}
