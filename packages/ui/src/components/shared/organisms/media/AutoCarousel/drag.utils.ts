export type DragSample = { x: number; t: number };

/** How long a throw keeps going: the higher, the further it glides. */
const GLIDE_TAU_MS = 260;
/** Only the last moments of the drag say how fast it was thrown. */
const VELOCITY_WINDOW_MS = 80;

/** Pointer speed on release, in px/ms; 0 when it stopped before letting go. */
export function releaseVelocity(samples: DragSample[], now: number): number {
  const recent = samples.filter(({ t }) => now - t <= VELOCITY_WINDOW_MS);
  const first = recent[0];
  const last = recent[recent.length - 1];
  if (!first || !last || last.t <= first.t) return 0;
  return (last.x - first.x) / (last.t - first.t);
}

/**
 * Where the throw ends: as far as its speed takes it, on the closest card
 * start (`offsets`) and never past the end of the list.
 */
export function glideTarget({
  from,
  velocity,
  max,
  offsets,
}: {
  from: number;
  velocity: number;
  max: number;
  offsets: number[];
}): number {
  const clamp = (x: number) => Math.min(Math.max(x, 0), Math.max(max, 0));
  const free = clamp(from - velocity * GLIDE_TAU_MS);
  return offsets
    .map(clamp)
    .reduce(
      (best, stop) =>
        Math.abs(stop - free) < Math.abs(best - free) ? stop : best,
      offsets.length ? clamp(offsets[0]!) : free,
    );
}

/** Position after `elapsed` ms: fast at first, then settling on the target. */
export function glidePosition(
  from: number,
  to: number,
  elapsed: number,
): number {
  const left = (to - from) * Math.exp(-Math.max(elapsed, 0) / GLIDE_TAU_MS);
  return Math.abs(left) < 0.5 ? to : to - left;
}
