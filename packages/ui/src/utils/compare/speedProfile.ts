/** A measured moment of a standing start. Metres, seconds and m/s. */
export type ProfilePoint = {
  time: number;
  /** Unknown when the trial was to a speed. */
  distance?: number;
  speed?: number;
};

type Knot = Required<ProfilePoint>;
type Motion = { distance: number; speed: number };

/** Final over average speed when only times are known: from rest, and rolling. */
const END_FROM_REST = 1.4;
const END_ROLLING = 1.08;
/** Average speed on the way from one speed to another, from 0 to 1. */
const USUAL_SHARE = 0.68;
const MAX_BEND = 60;

/** Share of the speed gain the average reaches with this bend. */
const shareOf = (bend: number) =>
  Math.abs(bend) < 1e-3
    ? 0.5 + bend / 12
    : 1 / (1 - Math.exp(-bend)) - 1 / bend;

/** Inverse of {@link shareOf}, by halves. */
function bendFor(share: number): number {
  let [low, high] = [-MAX_BEND, MAX_BEND];
  for (let i = 0; i < 40; i++) {
    const middle = (low + high) / 2;
    if (shareOf(middle) < share) low = middle;
    else high = middle;
  }
  return (low + high) / 2;
}

/**
 * Motion between two knots, meeting time, distance and speed at both ends. The
 * push fades as speed grows, as it does in a real moto.
 */
function between(a: Knot, b: Knot): (time: number) => Motion {
  const span = b.time - a.time;
  const mean = (b.distance - a.distance) / span;
  const gain = b.speed - a.speed;
  const share = gain ? (mean - a.speed) / gain : NaN;

  if (share > 0.02 && share < 0.98) {
    const bend = bendFor(share);
    const straight = Math.abs(bend) < 1e-3;
    const full = 1 - Math.exp(-bend);
    return (time) => {
      const u = (time - a.time) / span;
      const done = straight ? u : (1 - Math.exp(-bend * u)) / full;
      const area = straight ? (u * u) / 2 : u / full - done / bend;
      return {
        speed: a.speed + gain * done,
        distance: a.distance + span * (a.speed * u + gain * area),
      };
    };
  }
  // Speed peaked or dipped on the way: a parabola with that average.
  const bulge = 6 * (mean - (a.speed + b.speed) / 2);
  const speedAt = (u: number) => a.speed + gain * u + bulge * u * (1 - u);
  // Figures that deny each other: steady pace, at least it arrives on time.
  const steady = [0.25, 0.5, 0.75].some((u) => speedAt(u) < 0);
  return (time) => {
    const u = (time - a.time) / span;
    return steady
      ? { speed: mean, distance: a.distance + span * mean * u }
      : {
          speed: speedAt(u),
          distance:
            a.distance +
            span *
              (a.speed * u +
                (gain * u * u) / 2 +
                bulge * ((u * u) / 2 - (u * u * u) / 3)),
        };
  };
}

/** Fills in the speeds that were not measured, from the average ones. */
function withSpeeds(
  points: readonly (ProfilePoint & { distance: number })[],
  topSpeed = Infinity,
): Knot[] {
  const mean = (i: number) =>
    (points[i]!.distance - points[i - 1]!.distance) /
    (points[i]!.time - points[i - 1]!.time);
  return points.map((point, i) => {
    if (point.speed != null) return { ...point, speed: point.speed };
    const before = mean(i);
    const speed =
      i < points.length - 1
        ? (before + mean(i + 1)) / 2
        : before * (i === 1 ? END_FROM_REST : END_ROLLING);
    return { ...point, speed: Math.max(before, Math.min(speed, topSpeed)) };
  });
}

/**
 * Distance and speed at each second of a standing start, through every
 * measured point. Points come in order of time; after the last one the speed
 * holds.
 */
export function speedProfile(
  points: readonly ProfilePoint[],
  topSpeed?: number,
): (time: number) => Motion {
  const placed = points.filter(
    (p): p is ProfilePoint & { distance: number } => p.distance != null,
  );
  const knots = withSpeeds(
    [{ time: 0, distance: 0, speed: 0 }, ...placed],
    topSpeed,
  );
  // Trials to a speed: where they ended comes from the rest of the profile.
  for (const { time, distance, speed } of points) {
    if (distance != null || speed == null) continue;
    const next = knots.findIndex((knot) => knot.time > time);
    const last = knots[(next < 0 ? knots.length : next) - 1]!;
    const place =
      next < 0
        ? last.distance +
          (last.speed + (speed - last.speed) * USUAL_SHARE) * (time - last.time)
        : between(last, knots[next]!)(time).distance;
    knots.splice(next < 0 ? knots.length : next, 0, {
      time,
      distance: place,
      speed,
    });
  }
  const legs = knots.slice(1).map((knot, i) => ({
    until: knot.time,
    at: between(knots[i]!, knot),
  }));
  const end = knots[knots.length - 1]!;

  return (time) => {
    if (time <= 0) return { distance: 0, speed: 0 };
    const leg = legs.find(({ until }) => time <= until);
    return leg
      ? leg.at(time)
      : {
          speed: end.speed,
          distance: end.distance + end.speed * (time - end.time),
        };
  };
}
