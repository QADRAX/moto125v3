import { formatMessage } from "../../../../../messages/merge.js";
import type { UiMessages } from "../../../../../messages/types.js";
import { compareMotoName } from "../../../../../utils/compare/catalog.js";
import type {
  CompareRaceKey,
  RaceResult,
} from "../../../../../utils/compare/race.js";
import type { CompareMoto } from "../../../../../utils/compare/types.js";
import { raceGapText } from "../../../molecules/compare/CompareLane/CompareLane.utils.js";
import {
  DIAL_MIN,
  DIAL_STEP,
  RACE_CLOSE_SHARE,
  RACE_INITIAL,
} from "./CompareRace.constants.js";

/** Same dial for every moto, so needles can be compared. */
export function dialMax(motos: readonly CompareMoto[]): number {
  const top = Math.max(DIAL_MIN, ...motos.map((m) => m.test?.maxSpeed ?? 0));
  return Math.ceil(top / DIAL_STEP) * DIAL_STEP;
}

/** The usual race, or else the first one with a time. */
export function firstRace(races: readonly RaceResult[]): CompareRaceKey {
  const measured = races.filter(({ finish }) => finish);
  const keys = (measured.length ? measured : races).map(({ race }) => race.key);
  return keys.includes(RACE_INITIAL) ? RACE_INITIAL : keys[0]!;
}

/** The result in words, or what is missing to have one. */
export function raceSummary(
  motos: readonly CompareMoto[],
  result: RaceResult,
  labels: UiMessages["compare"]["race"],
): string {
  if (!result.finish) return labels.noData;
  if (result.winners.length)
    return `${outcome(motos, result, labels)} ${labels.source}`;
  const only = motos[result.gaps.findIndex((gap) => gap != null)]!;
  return motos.length > 1
    ? formatMessage(labels.onlyOne, { name: compareMotoName(only) })
    : labels.source;
}

/** Who wins and by how much. */
function outcome(
  motos: readonly CompareMoto[],
  { race, winners, runnerUp, gaps }: RaceResult,
  labels: UiMessages["compare"]["race"],
): string {
  if (winners.length > 1 || runnerUp == null) return labels.tie;
  const gap = gaps[runnerUp] ?? 0;
  const close = gap < race.goal * RACE_CLOSE_SHARE;
  const [near, far] =
    race.unit === "m"
      ? [labels.close, labels.gap]
      : [labels.speedClose, labels.speedGap];
  return formatMessage(close ? near : far, {
    winner: compareMotoName(motos[winners[0]!]!),
    next: compareMotoName(motos[runnerUp]!),
    gap: raceGapText(gap),
    goal: race.goal,
    speed: Math.round(race.goal - gap),
  });
}

/** "7,20 s": two fixed decimals, so the clock does not jump. */
export function raceTime(seconds: number): string {
  return `${seconds.toFixed(2).replace(".", ",")} s`;
}
