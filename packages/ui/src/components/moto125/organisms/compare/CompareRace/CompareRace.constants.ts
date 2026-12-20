import type { CompareRaceKey } from "../../../../../utils/compare/race.js";

/** Longer races replay faster, to last this long. */
export const RACE_MAX_SECONDS = 12;

/** The speedometers end here, or at the next step over the fastest moto. */
export const DIAL_MIN = 120;
export const DIAL_STEP = 20;

/** Below this share of the goal the finish reads as "almost at once". */
export const RACE_CLOSE_SHARE = 0.0075;

/** Race shown first, when measured. */
export const RACE_INITIAL: CompareRaceKey = "m400";
