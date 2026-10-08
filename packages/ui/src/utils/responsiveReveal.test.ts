import { describe, expect, it } from "vitest";
import {
  RESPONSIVE_INLINE_LABEL_TRANSITION,
  RESPONSIVE_OPACITY_TRANSITION,
  getInlineLabelRevealStyle,
  getRevealLayerStyle,
} from "./responsiveReveal.js";

describe("getRevealLayerStyle", () => {
  it("uses opacity transition when allowed", () => {
    const style = getRevealLayerStyle(true, true);
    expect(style.opacity).toBe(1);
    expect(style.transition).toBe(RESPONSIVE_OPACITY_TRANSITION);
  });

  it("disables transition while settling mount/hydration", () => {
    const style = getRevealLayerStyle(true, false);
    expect(style.opacity).toBe(1);
    expect(style.transition).toBe("none");
  });

  it("defaults allowTransition to true", () => {
    expect(getRevealLayerStyle(false).transition).toBe(
      RESPONSIVE_OPACITY_TRANSITION,
    );
  });
});

describe("getInlineLabelRevealStyle", () => {
  it("expands visible labels with transition when allowed", () => {
    const style = getInlineLabelRevealStyle(true, 0.8, true);
    expect(style.opacity).toBe(0.8);
    expect(style.maxWidth).toBe("12rem");
    expect(style.transition).toBe(RESPONSIVE_INLINE_LABEL_TRANSITION);
  });

  it("settles without transition on mount", () => {
    const style = getInlineLabelRevealStyle(true, 0.8, false);
    expect(style.opacity).toBe(0.8);
    expect(style.maxWidth).toBe("12rem");
    expect(style.transition).toBe("none");
  });

  it("collapses hidden labels", () => {
    const style = getInlineLabelRevealStyle(false, 0.8, false);
    expect(style.opacity).toBe(0);
    expect(style.maxWidth).toBe(0);
  });
});
