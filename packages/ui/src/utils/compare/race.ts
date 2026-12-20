import { speedProfile, type ProfilePoint } from "./speedProfile.js";
import type { CompareMoto, CompareRoadTest } from "./types.js";

const KMH_PER_MS = 3.6;

/** Standing-start trials of our tests: to a distance or to a speed. */
export const COMPARE_RACES = [
  { key: "m50", goal: 50, unit: "m" },
  { key: "m100", goal: 100, unit: "m" },
  { key: "m400", goal: 400, unit: "m" },
  { key: "m1000", goal: 1000, unit: "m" },
  { key: "kmh100", goal: 100, unit: "km/h" },
] as const;

export type CompareRaceRule = (typeof COMPARE_RACES)[number];
export type CompareRaceKey = CompareRaceRule["key"];

/** Seconds this moto took in a race. */
export function raceTimeOf(
  test: CompareRoadTest | undefined,
  race: CompareRaceRule,
): number | undefined {
  switch (race.key) {
    case "m50":
      return test?.acc50;
    case "m100":
      return test?.acc100;
    case "m400":
      return test?.acc400;
    case "m1000":
      return test?.acc1000;
    case "kmh100":
      return test?.acc100kmh;
  }
}

/** Speed in km/h at the finish line of a race to a distance. */
export function raceSpeedOf(
  test: CompareRoadTest | undefined,
  race: CompareRaceRule,
): number | undefined {
  switch (race.key) {
    case "m50":
      return test?.speed50;
    case "m100":
      return test?.speed100;
    case "m400":
      return test?.speed400;
    case "m1000":
      return test?.speed1000;
    case "kmh100":
      return undefined;
  }
}

/** Everything measured that agrees with the time of this race, in order. */
function racePoints(
  test: CompareRoadTest,
  race: CompareRaceRule,
): ProfilePoint[] {
  const points: ProfilePoint[] = [];
  // The race itself goes first: a typo in another mark must not change it.
  for (const mark of [race, ...COMPARE_RACES.filter((r) => r !== race)]) {
    const time = raceTimeOf(test, mark);
    if (!time) continue;
    const distance = mark.unit === "m" ? mark.goal : undefined;
    const speed = mark.unit === "m" ? raceSpeedOf(test, mark) : mark.goal;
    const agrees = points.every(
      (p) =>
        p.time !== time &&
        (p.distance == null ||
          distance == null ||
          p.time < time === p.distance < distance),
    );
    if (agrees)
      points.push({ time, distance, speed: speed && speed / KMH_PER_MS });
  }
  return points.sort((p, q) => p.time - q.time);
}

/** A moto at one instant of a race. */
export type RaceMoment = {
  /** Metres covered, or km/h reached: what the race is about. */
  progress: number;
  /** km/h. */
  speed: number;
};

/**
 * The race of a moto second by second, through all its measured times and
 * passing speeds. `null` without a time for the race.
 */
export function raceCurve(
  test: CompareRoadTest | undefined,
  race: CompareRaceRule,
): ((seconds: number) => RaceMoment) | null {
  const finish = raceTimeOf(test, race);
  if (!test || !finish) return null;
  const at = speedProfile(
    racePoints(test, race),
    test.maxSpeed && test.maxSpeed / KMH_PER_MS,
  );
  return (seconds) => {
    const { distance, speed: ms } = at(Math.min(seconds, finish));
    const speed = ms * KMH_PER_MS;
    const progress = race.unit === "m" ? distance : speed;
    return {
      speed,
      progress: seconds >= finish ? race.goal : Math.min(race.goal, progress),
    };
  };
}

export type RaceResult = {
  race: CompareRaceRule;
  /** Time of the first moto to the goal, in seconds; undefined = nobody measured. */
  finish?: number;
  /** What each moto lacks at `finish`, in the race unit; undefined = not measured. */
  gaps: (number | undefined)[];
  /** Empty with fewer than two measured motos: nobody beats anybody. */
  winners: number[];
  /** Closest moto behind the winners. */
  runnerUp?: number;
};

/** Result of a race, also when nobody has run it. */
export function raceResult(
  motos: readonly CompareMoto[],
  race: CompareRaceRule,
): RaceResult {
  const times = motos.map((m) => raceTimeOf(m.test, race));
  const known = times.filter((t): t is number => t != null);
  if (!known.length)
    return { race, gaps: motos.map(() => undefined), winners: [] };
  const finish = Math.min(...known);
  const chasers = times
    .flatMap((time, index) =>
      time != null && time > finish ? [{ time, index }] : [],
    )
    .sort((a, b) => a.time - b.time);
  return {
    race,
    finish,
    gaps: motos.map((m) => {
      const curve = raceCurve(m.test, race);
      return curve ? race.goal - curve(finish).progress : undefined;
    }),
    winners:
      known.length > 1
        ? times.flatMap((t, i) => (t === finish ? [i] : []))
        : [],
    runnerUp: chasers[0]?.index,
  };
}

/** Every race, measured or not. */
export function compareRaces(motos: readonly CompareMoto[]): RaceResult[] {
  return COMPARE_RACES.map((race) => raceResult(motos, race));
}
