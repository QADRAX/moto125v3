import type { UiMessages } from "../../../../../messages/types.js";
import type {
  CompareRaceRule,
  RaceMoment,
} from "../../../../../utils/compare/race.js";
import type { CompareMoto } from "../../../../../utils/compare/types.js";

export type CompareLaneOwnProps = {
  moto: CompareMoto;
  race: CompareRaceRule;
  /** The moto right now; undefined without a measured time. */
  moment?: RaceMoment;
  /** The race is on: live figures instead of the result. */
  running?: boolean;
  /** How far the first moto is right now, in the race unit. */
  gap?: number;
  /** First right now, or at the finish. */
  winner: boolean;
  /** End of the speedometer dial, km/h. */
  maxSpeed: number;
  labels: Pick<UiMessages["compare"], "notMeasured" | "race">;
};

export type CompareLaneProps = CompareLaneOwnProps;
