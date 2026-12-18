import { formatMessage } from "../../messages/merge.js";
import type { UiMessages } from "../../messages/types.js";

/** Copy for taxonomy (class / type) cards and rows. */
export type TaxonomyLabels = Pick<
  UiMessages["motos"],
  "exploreModels" | "exploreTypes" | "noModels" | "modelCount"
>;

/** "12 modelos" / "Sin modelos" / "Explorar modelos" when the count is unknown. */
export function taxonomyCountLabel(
  count: number | undefined,
  labels: TaxonomyLabels,
): string {
  if (typeof count !== "number") return labels.exploreModels;
  if (count === 0) return labels.noModels;
  return formatMessage(labels.modelCount, { count: String(count) });
}

/** Call to action when no count is shown: types for a class, models for a type. */
export function taxonomyExploreLabel(
  variant: "class" | "type",
  labels: TaxonomyLabels,
): string {
  return variant === "class" ? labels.exploreTypes : labels.exploreModels;
}
