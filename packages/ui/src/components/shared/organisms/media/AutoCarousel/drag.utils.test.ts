import { describe, expect, it } from "vitest";
import { glidePosition, glideTarget, releaseVelocity } from "./drag.utils.js";

describe("releaseVelocity", () => {
  it("measures the end of the drag only", () => {
    const samples = [
      { x: 0, t: 0 },
      { x: 500, t: 100 },
      { x: 510, t: 160 },
      { x: 530, t: 180 },
    ];
    expect(releaseVelocity(samples, 180)).toBeCloseTo(30 / 80);
  });

  it("is zero when the pointer stopped before letting go", () => {
    const samples = [
      { x: 0, t: 0 },
      { x: 300, t: 50 },
    ];
    expect(releaseVelocity(samples, 400)).toBe(0);
  });
});

describe("glideTarget", () => {
  const offsets = [0, 300, 600, 900];

  it("settles on the closest card without a throw", () => {
    expect(glideTarget({ from: 340, velocity: 0, max: 700, offsets })).toBe(
      300,
    );
  });

  it("goes further the faster it is thrown, up to the end", () => {
    expect(glideTarget({ from: 0, velocity: -1.2, max: 700, offsets })).toBe(
      300,
    );
    expect(glideTarget({ from: 0, velocity: -9, max: 700, offsets })).toBe(700);
    expect(glideTarget({ from: 300, velocity: 9, max: 700, offsets })).toBe(0);
  });

  it("stops anywhere when there is nothing to snap to", () => {
    expect(
      glideTarget({ from: 340, velocity: 0, max: 700, offsets: [] }),
    ).toBe(340);
  });
});

it("glides from one place to the other and ends exactly there", () => {
  expect(glidePosition(0, 300, 0)).toBe(0);
  expect(glidePosition(0, 300, 200)).toBeGreaterThan(150);
  expect(glidePosition(0, 300, 5000)).toBe(300);
});
