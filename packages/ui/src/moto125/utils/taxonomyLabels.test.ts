import { describe, expect, it } from "vitest";
import { esMessages } from "../../messages/es.js";
import { taxonomyCountLabel, taxonomyExploreLabel } from "./taxonomyLabels.js";

const l = esMessages.motos;

describe("taxonomyCountLabel", () => {
  it("formats a positive count", () => {
    expect(taxonomyCountLabel(12, l)).toBe("12 modelos");
  });
  it("uses noModels for zero", () => {
    expect(taxonomyCountLabel(0, l)).toBe(l.noModels);
  });
  it("invites to explore when the count is unknown", () => {
    expect(taxonomyCountLabel(undefined, l)).toBe(l.exploreModels);
  });
});

describe("taxonomyExploreLabel", () => {
  it("points classes to types and types to models", () => {
    expect(taxonomyExploreLabel("class", l)).toBe(l.exploreTypes);
    expect(taxonomyExploreLabel("type", l)).toBe(l.exploreModels);
  });
});
