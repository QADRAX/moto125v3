import { describe, expect, it } from "vitest";
import {
  computeMediaDisplaySize,
  provisionalMediaBox,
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
