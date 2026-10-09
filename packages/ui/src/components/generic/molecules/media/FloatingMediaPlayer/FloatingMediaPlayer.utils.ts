import {
  FLOATING_MEDIA_DOCK_CLEARANCE_PX,
  FLOATING_MEDIA_MAX_WIDTH_PX,
  FLOATING_MEDIA_MIN_WIDTH_PX,
  FLOATING_MEDIA_SNAP_DISTANCE_PX,
  FLOATING_MEDIA_VIEWPORT_PAD_PX,
} from "./FloatingMediaPlayer.constants.js";
import type { FloatingMediaPlayerMode } from "./FloatingMediaPlayer.type.js";

export type FloatingMediaStoredState = {
  mode: FloatingMediaPlayerMode;
  x: number;
  y: number;
  width: number;
};

/** SSR-safe viewport size (placeholder until the client mounts). */
export function floatingMediaViewportSize(): { width: number; height: number } {
  if (typeof window === "undefined") {
    return { width: 1280, height: 720 };
  }
  return { width: window.innerWidth, height: window.innerHeight };
}

export function heightForFloatingWidth(width: number): number {
  return Math.round((width * 9) / 16);
}

export function clampFloatingWidth(width: number): number {
  const viewport = floatingMediaViewportSize();
  const maxByViewport =
    viewport.width - FLOATING_MEDIA_VIEWPORT_PAD_PX * 2;
  const max = Math.min(FLOATING_MEDIA_MAX_WIDTH_PX, Math.max(FLOATING_MEDIA_MIN_WIDTH_PX, maxByViewport));
  return Math.min(max, Math.max(FLOATING_MEDIA_MIN_WIDTH_PX, Math.round(width)));
}

/**
 * Default frame width from the current viewport (mobile → desktop steps).
 * Used on first open when sessionStorage has no saved size.
 */
export function defaultFloatingMediaWidth(): number {
  const { width } = floatingMediaViewportSize();
  let target: number;
  if (width < 480) {
    target = width * 0.86;
  } else if (width < 768) {
    target = width * 0.58;
  } else if (width < 1280) {
    target = Math.min(420, width * 0.38);
  } else {
    target = Math.min(520, width * 0.3);
  }
  return clampFloatingWidth(target);
}

export function readFloatingMediaStorage(
  storageKey: string | undefined,
): FloatingMediaStoredState | null {
  if (!storageKey || typeof window === "undefined") return null;
  try {
    const raw = sessionStorage.getItem(storageKey);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as FloatingMediaStoredState;
    if (
      parsed &&
      (parsed.mode === "docked" ||
        parsed.mode === "expanded" ||
        parsed.mode === "floating" ||
        parsed.mode === "dismissed")
    ) {
      return {
        ...parsed,
        width: clampFloatingWidth(
          typeof parsed.width === "number"
            ? parsed.width
            : defaultFloatingMediaWidth(),
        ),
      };
    }
  } catch {
    /* ignore */
  }
  return null;
}

export function writeFloatingMediaStorage(
  storageKey: string | undefined,
  state: FloatingMediaStoredState,
): void {
  if (!storageKey || typeof window === "undefined") return;
  try {
    sessionStorage.setItem(storageKey, JSON.stringify(state));
  } catch {
    /* ignore */
  }
}

export function clampFloatingPosition(
  x: number,
  y: number,
  width: number,
  height: number,
): { x: number; y: number } {
  const pad = FLOATING_MEDIA_VIEWPORT_PAD_PX;
  const viewport = floatingMediaViewportSize();
  const maxX = Math.max(pad, viewport.width - width - pad);
  const maxY = Math.max(pad, viewport.height - height - pad);
  return {
    x: Math.min(maxX, Math.max(pad, x)),
    y: Math.min(maxY, Math.max(pad, y)),
  };
}

/** True when the floating frame is near the bottom-left dock corner. */
export function isNearDockSnap(
  x: number,
  y: number,
  width: number,
  height: number,
): boolean {
  const dock = defaultDockAnchor(width, height);
  const cx = x + width / 2;
  const cy = y + height / 2;
  const tx = dock.x + width / 2;
  const ty = dock.y + height / 2;
  const dist = Math.hypot(cx - tx, cy - ty);
  return dist <= FLOATING_MEDIA_SNAP_DISTANCE_PX;
}

export function defaultDockAnchor(
  width: number,
  height: number,
): { x: number; y: number } {
  const viewport = floatingMediaViewportSize();
  return {
    x: FLOATING_MEDIA_VIEWPORT_PAD_PX,
    y:
      viewport.height -
      FLOATING_MEDIA_DOCK_CLEARANCE_PX -
      height -
      FLOATING_MEDIA_VIEWPORT_PAD_PX,
  };
}
