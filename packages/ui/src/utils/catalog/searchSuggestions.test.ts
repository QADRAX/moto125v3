import type { Article } from "@moto125/domain-types";
import { describe, expect, it } from "vitest";
import {
  highlightMatch,
  makeArticleSnippet,
  suggestArticles,
} from "./filterArticles.js";

function article(title: string, date: string, text = ""): Article {
  return {
    documentId: title,
    title,
    slug: title,
    publicationDate: date,
    content: [{ __component: "article-content.text-content", Text: text }],
  } as unknown as Article;
}

const list = [
  article("Honda SH", "2025-01-01"),
  article("Comparativa", "2026-01-01", "Frente a la Honda PCX"),
  article("Voge", "2026-02-01"),
];

describe("suggestArticles", () => {
  it("puts title matches before newer body matches", () => {
    const { articles, total } = suggestArticles(list, "honda", 5);
    expect(articles.map((a) => a.title)).toEqual(["Honda SH", "Comparativa"]);
    expect(total).toBe(2);
  });

  it("returns the latest articles without a query", () => {
    const { articles, total } = suggestArticles(list, "", 1);
    expect(articles.map((a) => a.title)).toEqual(["Voge"]);
    expect(total).toBe(3);
  });
});

describe("highlightMatch", () => {
  it("ignores case and accents and escapes HTML", () => {
    expect(highlightMatch("<b> Edición", "edicion")).toBe(
      "&lt;b&gt; <mark>Edición</mark>",
    );
  });
});

describe("makeArticleSnippet", () => {
  it("turns table pipes into separators", () => {
    const a = article(
      "T",
      "2026-01-01",
      "Voge | 125\n|---|---|\n| Honda | SH |",
    );
    const html = makeArticleSnippet(a, "honda");
    expect(html).not.toContain("|");
    // Offsets come from the normalized text: the separator must survive it.
    expect(html).toContain("<mark>Honda</mark>");
  });
});
