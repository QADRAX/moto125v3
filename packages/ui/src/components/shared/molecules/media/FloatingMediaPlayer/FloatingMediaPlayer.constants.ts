export const FLOATING_MEDIA_MIN_WIDTH_PX = 200;
export const FLOATING_MEDIA_MAX_WIDTH_PX = 720;
export const FLOATING_MEDIA_SNAP_DISTANCE_PX = 72;
export const FLOATING_MEDIA_VIEWPORT_PAD_PX = 12;
/** Approx ActionDock bar height — docked player sits above the chrome. */
export const FLOATING_MEDIA_DOCK_CLEARANCE_PX = 72;

/**
 * SSR / storage fallback only — prefer {@link defaultFloatingMediaWidth} on client.
 * @deprecated Prefer viewport-based {@link defaultFloatingMediaWidth}.
 */
export const FLOATING_MEDIA_DEFAULT_WIDTH_PX = 320;

/** @deprecated Prefer {@link FLOATING_MEDIA_DEFAULT_WIDTH_PX}. */
export const FLOATING_MEDIA_DOCKED_WIDTH_PX = FLOATING_MEDIA_DEFAULT_WIDTH_PX;
/** @deprecated Prefer max width / free resize. */
export const FLOATING_MEDIA_EXPANDED_WIDTH_PX = 420;
