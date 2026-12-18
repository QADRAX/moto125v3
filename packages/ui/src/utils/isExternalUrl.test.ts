import { describe, expect, it } from "vitest";
import { isExternalUrl } from "./isExternalUrl.js";

describe("isExternalUrl", () => {
  it.each([
    "https://a.b",
    "HTTP://a.b",
    "//a.b",
    "/\\a.b",
    "\\\\a.b",
    " //a.b",
  ])("treats %s as external", (url) => {
    expect(isExternalUrl(url)).toBe(true);
  });

  it.each(["/motos", "#seccion", "motos", "mailto:a@b.c", "", null, undefined])(
    "treats %s as internal",
    (url) => {
      expect(isExternalUrl(url)).toBe(false);
    },
  );
});
