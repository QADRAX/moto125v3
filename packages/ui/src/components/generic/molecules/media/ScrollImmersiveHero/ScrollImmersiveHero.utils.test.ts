import { describe, expect, it } from "vitest";
import {
  easeProgress,
  frameAtProgress,
  geometryKey,
  progressFromTrack,
  scrubStyles,
  scrimGradient,
  smoothProgressToward,
} from "./ScrollImmersiveHero.utils.js";
import {
  SCROLL_IMMERSIVE_BLUR_FROM_PX,
  SCROLL_IMMERSIVE_PAGE_MAX_PX,
} from "./ScrollImmersiveHero.constants.js";

describe("easeProgress", () => {
  it("is gentle at the start (ease-in-out)", () => {
    expect(easeProgress(0)).toBe(0);
    expect(easeProgress(1)).toBe(1);
    expect(easeProgress(0.2)).toBeLessThan(0.2);
    expect(easeProgress(0.8)).toBeGreaterThan(0.8);
  });
});

describe("smoothProgressToward", () => {
  it("moves toward the target without overshooting past it in one step", () => {
    const next = smoothProgressToward(0, 1, 0.2);
    expect(next).toBeGreaterThan(0);
    expect(next).toBeLessThan(1);
  });

  it("snaps when close enough", () => {
    expect(smoothProgressToward(0.9995, 1, 0.2, 0.001)).toBe(1);
  });
});

describe("progressFromTrack", () => {
  it("stays 0 while the track is still below the nav", () => {
    expect(progressFromTrack(120, 2000, 800, 56)).toBe(0);
  });

  it("reaches 1 after the sticky travel", () => {
    expect(progressFromTrack(56 - 1200, 2000, 800, 56)).toBe(1);
  });
});

describe("geometryKey", () => {
  it("changes when the viewport changes", () => {
    expect(geometryKey(1200, 800, 56)).not.toBe(geometryKey(800, 600, 56));
  });
});

describe("frameAtProgress", () => {
  it("ends narrower than the viewport", () => {
    const f = frameAtProgress(1, 1400, 800);
    expect(f.width).toBe(SCROLL_IMMERSIVE_PAGE_MAX_PX);
  });
});

describe("scrubStyles", () => {
  it("starts blurred/dark and ends sharp with bottom-left title seat", () => {
    const start = scrubStyles(0, 1200, 800, 56);
    const end = scrubStyles(1, 1200, 800, 56);
    expect(start.media.filter).toContain(`blur(${SCROLL_IMMERSIVE_BLUR_FROM_PX}`);
    expect(end.media.filter).toBe("none");
    expect(start.overlay.justifyContent).toBe("flex-end");
    expect(end.overlay.justifyContent).toBe("flex-end");
    expect(end.overlay.textAlign).toBe("left");
    expect(Number.parseFloat(start.overlay.paddingBottom)).toBeGreaterThan(
      Number.parseFloat(end.overlay.paddingBottom),
    );
    expect(start.scrim.background).toContain("rgba(0,0,0,");
  });

  it("lightens the scrim across the scrub", () => {
    const a = scrimGradient(0);
    const b = scrimGradient(1);
    expect(a).not.toBe(b);
    expect(b).toContain("rgba(0,0,0,0.000)");
  });
});
