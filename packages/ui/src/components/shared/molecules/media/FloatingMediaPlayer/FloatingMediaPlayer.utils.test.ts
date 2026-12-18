import { afterEach, describe, expect, it, vi } from "vitest";
import {
  clampFloatingPosition,
  clampFloatingWidth,
  defaultDockAnchor,
  defaultFloatingMediaWidth,
  isNearDockSnap,
  readFloatingMediaStorage,
  writeFloatingMediaStorage,
} from "./FloatingMediaPlayer.utils.js";

describe("FloatingMediaPlayer.utils", () => {
  afterEach(() => {
    sessionStorage.clear();
    vi.unstubAllGlobals();
  });

  it("clamps floating position inside the viewport", () => {
    vi.stubGlobal("innerWidth", 800);
    vi.stubGlobal("innerHeight", 600);
    expect(clampFloatingPosition(-40, -10, 200, 112)).toEqual({ x: 12, y: 12 });
    expect(clampFloatingPosition(900, 700, 200, 112)).toEqual({
      x: 800 - 200 - 12,
      y: 600 - 112 - 12,
    });
  });

  it("clamps width between min and viewport max", () => {
    vi.stubGlobal("innerWidth", 1000);
    vi.stubGlobal("innerHeight", 800);
    expect(clampFloatingWidth(80)).toBe(200);
    expect(clampFloatingWidth(900)).toBe(720);
  });

  it("picks a viewport-based default width", () => {
    vi.stubGlobal("innerWidth", 390);
    vi.stubGlobal("innerHeight", 800);
    expect(defaultFloatingMediaWidth()).toBe(clampFloatingWidth(390 * 0.86));

    vi.stubGlobal("innerWidth", 1440);
    expect(defaultFloatingMediaWidth()).toBe(clampFloatingWidth(Math.min(520, 1440 * 0.3)));
  });

  it("snaps near the bottom-left dock corner", () => {
    vi.stubGlobal("innerWidth", 1000);
    vi.stubGlobal("innerHeight", 800);
    const w = 280;
    const h = Math.round((w * 9) / 16);
    const dock = defaultDockAnchor(w, h);
    expect(isNearDockSnap(dock.x, dock.y, w, h)).toBe(true);
    expect(isNearDockSnap(dock.x + 400, dock.y - 300, w, h)).toBe(false);
  });

  it("reads and writes sessionStorage state", () => {
    writeFloatingMediaStorage("pip:test", {
      mode: "dismissed",
      x: 10,
      y: 20,
      width: 240,
    });
    expect(readFloatingMediaStorage("pip:test")).toEqual({
      mode: "dismissed",
      x: 10,
      y: 20,
      width: 240,
    });
    expect(readFloatingMediaStorage(undefined)).toBeNull();
  });
});
