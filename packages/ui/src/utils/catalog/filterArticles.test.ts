import { describe, expect, it } from "vitest";
import type { Article } from "@moto125/domain-types";
import { filterArticles, makeArticleSnippet } from "./filterArticles.js";
import {
  MAX_CSV_PARAM_VALUES,
  MAX_SEARCH_QUERY_LENGTH,
  parseCsvParam,
  parseSearchQuery,
} from "./normalize.js";

function article(slug: string, text: string, onRead?: () => void): Article {
  const block = {
    __component: "article-content.text-content",
    get Text() {
      onRead?.();
      return text;
    },
  };
  return {
    id: 1,
    documentId: slug,
    slug,
    title: slug,
    content: [block],
  } as unknown as Article;
}

describe("article search", () => {
  it("matches body text without diacritics and highlights it", () => {
    const a = article("uno", "La **tracción** es buena");
    expect(filterArticles([a], { q: "TRACCION" })).toEqual([a]);
    expect(filterArticles([a], { q: "nada" })).toEqual([]);
    expect(makeArticleSnippet(a, "traccion")).toContain(
      "<mark>tracción</mark>",
    );
  });

  it("reads each article body once across searches", () => {
    let reads = 0;
    const a = article("dos", "texto", () => reads++);
    filterArticles([a], { q: "uno" });
    const afterFirst = reads;
    filterArticles([a], { q: "texto" });
    makeArticleSnippet(a, "texto");
    expect(afterFirst).toBeGreaterThan(0);
    expect(reads).toBe(afterFirst);
  });

  it("caps URL input", () => {
    expect(parseSearchQuery("  moto  ")).toBe("moto");
    expect(parseSearchQuery("a".repeat(5000))).toHaveLength(
      MAX_SEARCH_QUERY_LENGTH,
    );
    expect(parseCsvParam("a,".repeat(500))).toHaveLength(MAX_CSV_PARAM_VALUES);
  });
});
