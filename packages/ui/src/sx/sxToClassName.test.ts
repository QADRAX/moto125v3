import { describe, expect, it } from "vitest";
import { sxToClassName } from "./sxToClassName.js";

describe("sxToClassName", () => {
  it("returns undefined for empty input", () => {
    expect(sxToClassName()).toBeUndefined();
    expect(sxToClassName(null)).toBeUndefined();
    expect(sxToClassName({})).toBeUndefined();
  });

  it.each([
    [{ display: "flex" as const }, "flex"],
    [{ gap: "md" as const }, "gap-4"],
    [{ fontSize: "xl" as const }, "text-xl"],
    [{ bg: "surface" as const }, "bg-[var(--color-surface)]"],
    [{ width: "lg" as const }, "w-44"],
    [{ height: "sm" as const }, "h-8"],
    [{ maxWidth: "page" as const }, "max-w-page"],
    [{ maxWidth: "main" as const }, "max-w-main"],
    [{ maxWidth: "wide" as const }, "max-w-wide"],
    [{ aspectRatio: "wide" as const }, "aspect-[4/3]"],
    [{ gridAutoFill: "sm" as const }, "minmax(140px"],
    [{ colSpanLg: 2 as const }, "lg:col-span-2"],
  ])("maps %j", (sx, expected) => {
    expect(sxToClassName(sx)).toContain(expected);
  });

  it("composes grid breakpoints", () => {
    const cn = sxToClassName({
      display: "grid",
      gridCols: 1,
      gridColsSm: 2,
      gridColsMd: 3,
      gridColsLg: 4,
    });
    expect(cn).toContain("grid-cols-1");
    expect(cn).toContain("sm:grid-cols-2");
    expect(cn).toContain("md:grid-cols-3");
    expect(cn).toContain("lg:grid-cols-4");
  });

  it("maps mx pull", () => {
    expect(sxToClassName({ mx: "pull" })).toContain("-mx-4");
  });
});
