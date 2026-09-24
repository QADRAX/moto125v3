import { describe, expect, it } from "vitest";
import { isolateMarkdownBlockImages } from "./isolateMarkdownBlockImages.js";

describe("isolateMarkdownBlockImages", () => {
  it("splits inline images onto their own paragraphs", () => {
    const input =
      "Tras el lanzamiento ![Zontes](https://cdn.example/z.jpg) el modelo llega a tiendas.";
    const out = isolateMarkdownBlockImages(input);
    expect(out).toBe(
      [
        "Tras el lanzamiento",
        "",
        "![Zontes](https://cdn.example/z.jpg)",
        "",
        "el modelo llega a tiendas.",
      ].join("\n"),
    );
  });

  it("leaves table cell images alone", () => {
    const input = [
      "| Foto | Nota |",
      "| --- | --- |",
      "| ![a](https://cdn.example/a.jpg) | ok |",
    ].join("\n");
    expect(isolateMarkdownBlockImages(input)).toBe(input);
  });

  it("does not touch fenced code", () => {
    const input = ["```md", "text ![x](https://cdn.example/x.jpg) more", "```"].join(
      "\n",
    );
    expect(isolateMarkdownBlockImages(input)).toBe(input);
  });

  it("does not break list items", () => {
    const input = "- item with ![x](https://cdn.example/x.jpg) inline";
    expect(isolateMarkdownBlockImages(input)).toBe(input);
  });

  it("ensures blank lines around a lone image line", () => {
    const input = ["Intro", "![solo](https://cdn.example/s.jpg)", "Outro"].join(
      "\n",
    );
    expect(isolateMarkdownBlockImages(input)).toBe(
      [
        "Intro",
        "",
        "![solo](https://cdn.example/s.jpg)",
        "",
        "Outro",
      ].join("\n"),
    );
  });
});
