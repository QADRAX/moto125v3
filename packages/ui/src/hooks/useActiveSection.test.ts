import { afterEach, describe, expect, it } from "vitest";
import { resolveActiveSection } from "./useActiveSection.js";

function section(id: string, top: number) {
  const el = document.createElement("section");
  el.id = id;
  el.getBoundingClientRect = () => ({ top }) as DOMRect;
  document.body.append(el);
}

describe("resolveActiveSection", () => {
  afterEach(() => {
    document.body.innerHTML = "";
  });

  it("returns the first section before any crosses the reading line", () => {
    section("a", 400);
    section("b", 900);
    expect(resolveActiveSection(["a", "b"])).toBe("a");
  });

  it("returns the last section that crossed the reading line", () => {
    section("a", -600);
    section("b", 100);
    section("c", 700);
    expect(resolveActiveSection(["a", "b", "c"])).toBe("b");
  });

  it("ignores ids that are not on the page", () => {
    section("b", 300);
    expect(resolveActiveSection(["a", "b"])).toBe("b");
    expect(resolveActiveSection(["x"])).toBeNull();
  });
});
