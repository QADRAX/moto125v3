import { describe, expect, it } from "vitest";
import { mergeRootSlotProps, mergeSlotProps } from "./slots.js";

describe("mergeSlotProps", () => {
  it("returns defaults when overrides are undefined", () => {
    const defaults = { level: 3 as const, weight: "semibold" as const };
    expect(mergeSlotProps(defaults, undefined)).toEqual(defaults);
    expect(mergeSlotProps(defaults, null)).toEqual(defaults);
  });

  it("lets consumer overrides win on scalar props", () => {
    expect(
      mergeSlotProps(
        { level: 3 as const, color: "muted" as const },
        { level: 4 as const },
      ),
    ).toEqual({ level: 4, color: "muted" });
  });

  it("concatenates className", () => {
    expect(
      mergeSlotProps({ className: "a" }, { className: "b" }).className,
    ).toContain("a");
    expect(
      mergeSlotProps({ className: "a" }, { className: "b" }).className,
    ).toContain("b");
  });

  it("shallow-merges sx", () => {
    expect(
      mergeSlotProps(
        { sx: { gap: "md" as const, p: "sm" as const } },
        { sx: { gap: "lg" as const, m: "none" as const } },
      ).sx,
    ).toEqual({ gap: "lg", p: "sm", m: "none" });
  });

  it("shallow-merges style", () => {
    expect(
      mergeSlotProps(
        { style: { maxHeight: 36, maxWidth: 36 } },
        { style: { maxHeight: 48 } },
      ).style,
    ).toEqual({ maxHeight: 48, maxWidth: 36 });
  });

  it("ignores undefined override keys", () => {
    expect(
      mergeSlotProps(
        { level: 3 as const, color: "muted" as const },
        { level: undefined, color: "primary" as const },
      ),
    ).toEqual({ level: 3, color: "primary" });
  });
});

describe("mergeRootSlotProps", () => {
  it("merges host className/sx then slotProps.root", () => {
    const result = mergeRootSlotProps(
      {
        sx: { display: "flex" as const, gap: "md" as const },
        className: "root",
      },
      { className: "host", sx: { gap: "lg" as const } },
      { sx: { alignItems: "center" as const }, className: "override" },
    );
    expect(result.sx).toEqual({
      display: "flex",
      gap: "lg",
      alignItems: "center",
    });
    expect(result.className).toContain("root");
    expect(result.className).toContain("host");
    expect(result.className).toContain("override");
  });
});
