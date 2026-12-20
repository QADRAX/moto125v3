import type { UiMessages } from "../../../../../messages/types.js";
import type { SectionNavItem } from "../../../../shared/molecules/navigation/SectionNav/SectionNav.type.js";
import { COMPARE_SECTION_IDS } from "./CompareView.constants.js";

/** The same sections in every comparison, whatever data it has. */
export function compareSections(
  labels: UiMessages["compare"],
): SectionNavItem[] {
  return [
    { id: COMPARE_SECTION_IDS.race, label: labels.race.title },
    { id: COMPARE_SECTION_IDS.road, label: labels.road.title },
    { id: COMPARE_SECTION_IDS.fit, label: labels.fit.short },
    { id: COMPARE_SECTION_IDS.specs, label: labels.specs.short },
  ];
}
