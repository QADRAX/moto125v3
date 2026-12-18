import { describe, expect, it } from "vitest";
import { computeMenuSurfaceAnchor } from "./useMenuSurfaceAnchor.js";

describe("computeMenuSurfaceAnchor", () => {
  it("uses a full-width sheet below sm (up)", () => {
    const anchor = computeMenuSurfaceAnchor(
      { top: 500, bottom: 540, left: 20, right: 60 },
      390,
      800,
      "up",
    );
    expect(anchor.layout).toBe("sheet");
    expect(anchor.left).toBe(8);
    expect(anchor.right).toBe(8);
    expect(anchor.width).toBe("auto");
    expect(anchor.bottom).toBeGreaterThan(0);
  });

  it("pins flush to the trigger right edge on sm+ (up)", () => {
    const anchor = computeMenuSurfaceAnchor(
      { top: 700, bottom: 740, left: 900, right: 980 },
      1200,
      800,
      "up",
    );
    expect(anchor.layout).toBe("flush");
    expect(anchor.right).toBe(1200 - 980);
    expect(anchor.width).toBe(240);
    expect(anchor.left).toBeUndefined();
  });

  it("shifts flush panels near the left edge to stay on-screen", () => {
    const anchor = computeMenuSurfaceAnchor(
      { top: 80, bottom: 120, left: 8, right: 48 },
      700,
      800,
      "down",
    );
    expect(anchor.layout).toBe("flush");
    expect(typeof anchor.width).toBe("number");
    const width = anchor.width as number;
    expect(width).toBeGreaterThanOrEqual(160);
    expect(anchor.right + width).toBeLessThanOrEqual(700 - 8);
  });

  it("uses a full-width sheet below sm (down)", () => {
    const anchor = computeMenuSurfaceAnchor(
      { top: 40, bottom: 80, left: 300, right: 360 },
      400,
      700,
      "down",
    );
    expect(anchor.layout).toBe("sheet");
    expect(anchor.top).toBe(84);
    expect(anchor.left).toBe(8);
    expect(anchor.right).toBe(8);
  });
});
