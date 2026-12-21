/** Bar of the last place, so it still shows. */
const LAST_SHARE = 40;

/**
 * Where a figure sits between the first and the last place of its ranking,
 * as a bar of 40–100: the five are a few units apart, so bars against zero
 * would all look full. Works whichever way the figure counts.
 */
export function closeness(value: number, leader: number, last: number): number {
  const spread = Math.abs(leader - last);
  if (spread === 0) return 100;
  const behind = Math.min(Math.abs(leader - value) / spread, 1);
  return 100 - behind * (100 - LAST_SHARE);
}
