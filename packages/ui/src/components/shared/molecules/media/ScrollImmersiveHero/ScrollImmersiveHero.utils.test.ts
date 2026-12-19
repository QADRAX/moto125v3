import { describe, expect, it } from "vitest";
import {
  compactLayers,
  compactScrub,
  easeProgress,
  endHeroHeight,
  frameAtProgress,
  geometryKey,
  progressFromTrack,
  scrubStyles,
  scrimGradient,
  smoothProgressToward,
  trackHeightForScrub,
} from "./ScrollImmersiveHero.utils.js";
import {
  SCROLL_IMMERSIVE_BLUR_FROM_PX,
  SCROLL_IMMERSIVE_HERO_MIN_PX,
  SCROLL_IMMERSIVE_PAGE_MAX_PX,
  SCROLL_IMMERSIVE_TRACK_TRAVEL_FACTOR,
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
  it("changes when the viewport or image aspect changes", () => {
    expect(geometryKey(1200, 800, 56)).not.toBe(geometryKey(800, 600, 56));
    expect(geometryKey(390, 700, 56, 1)).not.toBe(
      geometryKey(390, 700, 56, 16 / 9),
    );
  });
});

describe("frameAtProgress", () => {
  it("ends narrower than the viewport", () => {
    const f = frameAtProgress(1, 1400, 800);
    expect(f.width).toBe(SCROLL_IMMERSIVE_PAGE_MAX_PX);
  });
});

describe("endHeroHeight", () => {
  it("matches settled width to the cover aspect ratio", () => {
    const landscape = endHeroHeight(390, 700, 16 / 9);
    expect(landscape).toBe(SCROLL_IMMERSIVE_HERO_MIN_PX);

    const square = endHeroHeight(1400, 900, 1);
    expect(square).toBeGreaterThan(landscape);
    expect(square).toBeLessThanOrEqual(700);
  });

  it("falls back to legacy vw clamp without aspect", () => {
    const legacy = endHeroHeight(1200, 800);
    expect(legacy).toBe(Math.min(700, Math.max(260, 1200 * 0.45)));
  });
});

describe("trackHeightForScrub", () => {
  it("shortens the track when settled height is closer to the viewport", () => {
    const tallTravel = trackHeightForScrub(700, 260);
    const shortTravel = trackHeightForScrub(700, 500);
    expect(shortTravel).toBeLessThan(tallTravel);
    expect(shortTravel).toBe(
      700 + (700 - 500) * SCROLL_IMMERSIVE_TRACK_TRAVEL_FACTOR,
    );
  });
});

describe("scrubStyles", () => {
  it("starts blurred/dark and ends sharp with bottom-left title seat on desktop", () => {
    const start = scrubStyles(0, 1200, 800, 56);
    const end = scrubStyles(1, 1200, 800, 56);
    expect(start.media.filter).toContain(`blur(${SCROLL_IMMERSIVE_BLUR_FROM_PX}`);
    expect(end.media.filter).toBe("none");
    expect(start.media.transform).toContain("scale(");
    expect(end.media.transform).toBe("none");
    expect(start.overlay.justifyContent).toBe("flex-end");
    expect(end.overlay.justifyContent).toBe("flex-end");
    expect(end.overlay.textAlign).toBe("left");
    expect(Number.parseFloat(start.overlay.paddingBottom)).toBeGreaterThan(
      Number.parseFloat(end.overlay.paddingBottom),
    );
    expect(start.scrim.background).toContain("rgba(0,0,0,");
  });

  it("settles to a shorter stage for landscape covers", () => {
    const square = scrubStyles(1, 390, 700, 56, 1);
    const landscape = scrubStyles(1, 390, 700, 56, 16 / 9);
    expect(Number.parseFloat(landscape.stage.height)).toBeLessThan(
      Number.parseFloat(square.stage.height),
    );
    expect(landscape.media.filter).toBe("none");
  });

  it("lightens the scrim across the scrub", () => {
    const a = scrimGradient(0);
    const b = scrimGradient(1);
    expect(a).not.toBe(b);
    expect(b).toContain("rgba(0,0,0,0.000)");
  });
});

describe("compactScrub", () => {
  const at = (scrolled: number, title = 180) =>
    compactScrub(56 - scrolled, 756, 56, 260, title);

  it("fills the screen at the top of the page", () => {
    expect(at(0)).toMatchObject({ progress: 0, stageHeight: 756 });
  });

  it("keeps the stage bottom on the track bottom until it settles", () => {
    for (let y = 0; y <= 496; y += 31) {
      const trackBottom = 56 - y + 756;
      expect(56 + at(y).stageHeight).toBe(trackBottom);
    }
    expect(at(496)).toMatchObject({ progress: 1, stageHeight: 260 });
  });

  it("settles taller when the title does not fit the cover", () => {
    expect(at(700, 320).stageHeight).toBe(360);
  });
});

describe("compactLayers", () => {
  const at = (scrolled: number) => compactScrub(56 - scrolled, 756, 56, 260, 180);

  it("does not move the title when a scroll step only changes the stage", () => {
    const before = compactLayers(0.2, at(100)).titleTop;
    expect(compactLayers(0.2, at(200)).titleTop).toBe(before);
  });

  it("keeps title and cover filling the stage when the follow lags", () => {
    for (const [progress, y] of [[0, 496], [0.3, 400], [1, 0]] as const) {
      const scrub = at(y);
      const { titleTop, mediaHeight } = compactLayers(progress, scrub);
      expect(titleTop + 180).toBeLessThanOrEqual(scrub.stageHeight);
      expect(mediaHeight).toBeGreaterThanOrEqual(scrub.stageHeight);
    }
  });

  it("seats the title at the bottom of the settled cover", () => {
    expect(compactLayers(1, at(496)).titleTop).toBe(260 - 24 - 180);
  });
});
