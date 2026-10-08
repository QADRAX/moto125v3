import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  MEDIA_REVEAL_MIN_MS,
  clearMediaRevealCache,
  computeMediaDisplaySize,
  isCachedImage,
  markMediaRevealed,
  prepareMediaReveal,
  provisionalMediaBox,
  wasMediaRevealed,
} from "./mediaReveal.js";

describe("provisionalMediaBox", () => {
  it("uses full max width and 3:2 height", () => {
    expect(provisionalMediaBox(600)).toEqual({ width: 600, height: 400 });
  });
});

describe("computeMediaDisplaySize", () => {
  it("fits landscape image into maxWidth without upscaling", () => {
    expect(computeMediaDisplaySize(2000, 1000, 800)).toEqual({
      width: 800,
      height: 400,
    });
  });

  it("keeps native size when image is narrower than maxWidth", () => {
    expect(computeMediaDisplaySize(400, 600, 800)).toEqual({
      width: 400,
      height: 600,
    });
  });

  it("falls back to provisional when natural size is missing", () => {
    expect(computeMediaDisplaySize(0, 0, 640)).toEqual(
      provisionalMediaBox(640),
    );
  });
});

describe("media reveal session cache", () => {
  afterEach(() => {
    clearMediaRevealCache();
  });

  it("tracks revealed srcs for the session", () => {
    expect(wasMediaRevealed("/a.jpg")).toBe(false);
    markMediaRevealed("/a.jpg");
    expect(wasMediaRevealed("/a.jpg")).toBe(true);
  });
});

describe("isCachedImage", () => {
  it("is true when complete with natural size", () => {
    const img = {
      complete: true,
      naturalWidth: 800,
    } as HTMLImageElement;
    expect(isCachedImage(img)).toBe(true);
  });

  it("is false when not complete", () => {
    const img = {
      complete: false,
      naturalWidth: 800,
    } as HTMLImageElement;
    expect(isCachedImage(img)).toBe(false);
  });
});

describe("prepareMediaReveal", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.stubGlobal(
      "requestAnimationFrame",
      (cb: FrameRequestCallback) => {
        cb(0);
        return 1;
      },
    );
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
    clearMediaRevealCache();
  });

  function makeImg(complete: boolean): HTMLImageElement {
    return {
      complete,
      naturalWidth: 640,
      naturalHeight: 400,
      decode: () => Promise.resolve(),
    } as unknown as HTMLImageElement;
  }

  it("skips min hold for cached images", async () => {
    const onReady = vi.fn();
    prepareMediaReveal(makeImg(true), onReady, {
      minMs: MEDIA_REVEAL_MIN_MS,
      startedAt: performance.now(),
    });

    await vi.runAllTimersAsync();
    expect(onReady).toHaveBeenCalledTimes(1);
  });

  it("waits minMs for non-cached images", async () => {
    const onReady = vi.fn();
    const startedAt = performance.now();
    prepareMediaReveal(makeImg(false), onReady, {
      minMs: MEDIA_REVEAL_MIN_MS,
      startedAt,
    });

    await vi.advanceTimersByTimeAsync(MEDIA_REVEAL_MIN_MS - 1);
    expect(onReady).not.toHaveBeenCalled();

    await vi.advanceTimersByTimeAsync(1);
    expect(onReady).toHaveBeenCalledTimes(1);
  });
});
