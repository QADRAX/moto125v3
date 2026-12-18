import { describe, expect, it } from "vitest";
import { findMarkdownImages, replaceMarkdownImages } from "./markdownImages.js";
import { isolateMarkdownBlockImages } from "./isolateMarkdownBlockImages.js";

const REGEX = /!\[[^\]]*]\([^)]+\)/g;

describe("findMarkdownImages", () => {
  it.each([
    "a ![x](u) b ![](v)",
    "![]() ![a](b)",
    "![a] (b) ![c](d)",
    "![![a](b)](c)",
    "![a[b](c)",
    "![open ![a](b",
    "no images",
  ])("matches what the markdown image pattern matches in %s", (text) => {
    const found = findMarkdownImages(text).map((r) =>
      text.slice(r.start, r.end),
    );
    expect(found).toEqual(text.match(REGEX) ?? []);
  });

  it("replaces every image", () => {
    expect(replaceMarkdownImages("a ![x](u) b ![y](v)", "")).toBe("a  b ");
  });

  it.each(["![", "![](", "![a]", "\t|"])(
    "stays fast on many repetitions of %s",
    (piece) => {
      const input = `:${piece.repeat(100_000)}x`;
      const start = performance.now();
      isolateMarkdownBlockImages(input);
      // The regex version needed more than ten seconds here.
      expect(performance.now() - start).toBeLessThan(3000);
    },
  );
});
