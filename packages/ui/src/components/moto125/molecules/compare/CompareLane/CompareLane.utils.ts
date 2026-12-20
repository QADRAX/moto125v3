import { formatMessage } from "../../../../../messages/merge.js";
import {
  raceSpeedOf,
  type CompareRaceRule,
} from "../../../../../utils/compare/race.js";
import type { CompareMoto } from "../../../../../utils/compare/types.js";
import { fmtNum } from "../../moto/MotoFichaTecnicaBlock/MotoFichaTecnicaBlock.utils.js";
import type { CompareLaneProps } from "./CompareLane.type.js";

type Labels = CompareLaneProps["labels"];

/** "46", but "2,4" under ten: in short races every half metre counts. */
export function raceGapText(gap: number): string {
  return fmtNum(gap < 10 ? Math.round(gap * 10) / 10 : Math.round(gap));
}

/** Place of a moto, live or when the winner reaches the goal. */
export function laneStanding(
  race: CompareRaceRule,
  gap: number,
  winner: boolean,
  labels: Labels["race"],
  running = false,
): string {
  if (winner) return labels.first;
  // Side by side, or the figure above already says the speed.
  if (running && (gap < 0.05 || race.unit === "km/h")) return "\u00a0";
  return race.unit === "m"
    ? formatMessage(labels.behind, { gap: raceGapText(gap) })
    : formatMessage(labels.behindSpeed, {
        speed: fmtNum(Math.round(race.goal - gap)),
      });
}

/** Speed at the finish line, when the race is to a distance. */
export function lanePassing(
  moto: CompareMoto,
  race: CompareRaceRule,
  labels: Labels["race"],
): string | undefined {
  const speed = raceSpeedOf(moto.test, race);
  return speed
    ? formatMessage(labels.passing, { speed: fmtNum(speed) })
    : undefined;
}

/** Why there is no time: not measured, or the moto does not go that fast. */
export function laneMissing(
  moto: CompareMoto,
  race: CompareRaceRule,
  labels: Labels,
): string {
  const top = moto.test?.maxSpeed;
  return race.unit === "km/h" && top && top < race.goal
    ? formatMessage(labels.race.unreachable, { goal: race.goal })
    : labels.notMeasured;
}
