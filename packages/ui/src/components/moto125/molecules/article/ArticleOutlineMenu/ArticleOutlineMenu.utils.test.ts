import { describe, expect, it, vi, afterEach } from "vitest";
import { activeOutlineIdFromScroll } from "./ArticleOutlineMenu.hooks.js";
import { ARTICLE_OUTLINE_SCROLL_OFFSET_PX } from "./ArticleOutlineMenu.constants.js";
import {
  activeArticleOutlineLabel,
  collectArticleOutlineItems,
  outlineLevelPrefix,
  scrollToArticleOutlineId,
  withArticleOutlineRoot,
} from "./ArticleOutlineMenu.utils.js";

describe("collectArticleOutlineItems", () => {
  it("collects markdown #–#### headings and structural sections in order", () => {
    const root = document.createElement("div");
    root.innerHTML = `
      <h1 id="titulo">Título de sección</h1>
      <h2 id="intro">Introducción</h2>
      <h3 id="detalle">Detalle</h3>
      <section id="article-prestaciones" data-article-section="Prestaciones">
        <h2 id="prest-heading">Prestaciones</h2>
      </section>
      <section id="article-pros-cons" data-article-section="Pros y Contras"></section>
      <section id="article-video" data-article-section="Vídeo de Youtube"></section>
    `;

    expect(collectArticleOutlineItems(root)).toEqual([
      { id: "titulo", label: "Título de sección", level: 1, kind: "section" },
      { id: "intro", label: "Introducción", level: 2, kind: "section" },
      { id: "detalle", label: "Detalle", level: 3, kind: "section" },
      {
        id: "article-prestaciones",
        label: "Prestaciones",
        level: 1,
        kind: "section",
      },
      {
        id: "article-pros-cons",
        label: "Pros y Contras",
        level: 1,
        kind: "section",
      },
      {
        id: "article-video",
        label: "Vídeo de Youtube",
        level: 1,
        kind: "section",
      },
    ]);
  });

  it("skips headings nested inside structural sections", () => {
    const root = document.createElement("div");
    root.innerHTML = `
      <h2 id="keep">Keep</h2>
      <section id="article-related-motos" data-article-section="Motos">
        <h2 id="nested-pill">Motos</h2>
      </section>
    `;

    expect(collectArticleOutlineItems(root)).toEqual([
      { id: "keep", label: "Keep", level: 2, kind: "section" },
      {
        id: "article-related-motos",
        label: "Motos",
        level: 1,
        kind: "section",
      },
    ]);
  });

  it("dedupes by id", () => {
    const root = document.createElement("div");
    root.innerHTML = `
      <h2 id="same">First</h2>
      <section id="same" data-article-section="Second"></section>
    `;

    expect(collectArticleOutlineItems(root)).toEqual([
      { id: "same", label: "First", level: 2, kind: "section" },
    ]);
  });
});

describe("withArticleOutlineRoot", () => {
  it("prepends the Introducción root when body has sections", () => {
    expect(
      withArticleOutlineRoot(
        [{ id: "intro", label: "Intro", level: 1, kind: "section" }],
        { id: "article-start", label: "Introducción" },
      ),
    ).toEqual([
      {
        id: "article-start",
        label: "Introducción",
        level: 0,
        kind: "root",
      },
      { id: "intro", label: "Intro", level: 1, kind: "section" },
    ]);
  });

  it("keeps empty body without a lone root", () => {
    expect(
      withArticleOutlineRoot([], { id: "article-start", label: "Title" }),
    ).toEqual([]);
  });
});

describe("activeArticleOutlineLabel", () => {
  it("returns the active section label for the dock trigger", () => {
    const items = [
      {
        id: "article-start",
        label: "Introducción",
        level: 0,
        kind: "root" as const,
      },
      { id: "intro", label: "Contexto", level: 1, kind: "section" as const },
    ];
    expect(activeArticleOutlineLabel(items, "intro", "Índice")).toBe(
      "Contexto",
    );
    expect(activeArticleOutlineLabel(items, null, "Índice")).toBe(
      "Introducción",
    );
  });
});

describe("outlineLevelPrefix", () => {
  it("marks nested heading depth without changing typeface", () => {
    expect(outlineLevelPrefix(0)).toBe("");
    expect(outlineLevelPrefix(1)).toBe("");
    expect(outlineLevelPrefix(2)).toBe("· ");
    expect(outlineLevelPrefix(3)).toBe("·· ");
    expect(outlineLevelPrefix(4)).toBe("··· ");
  });
});

describe("activeOutlineIdFromScroll", () => {
  afterEach(() => {
    document.body.innerHTML = "";
    vi.restoreAllMocks();
  });

  it("picks the last section above the reading line", () => {
    const a = document.createElement("h2");
    a.id = "a";
    const b = document.createElement("h2");
    b.id = "b";
    document.body.append(a, b);
    vi.spyOn(a, "getBoundingClientRect").mockReturnValue({
      top: 40,
      bottom: 60,
      left: 0,
      right: 0,
      width: 0,
      height: 20,
      x: 0,
      y: 40,
      toJSON: () => ({}),
    });
    vi.spyOn(b, "getBoundingClientRect").mockReturnValue({
      top: 200,
      bottom: 220,
      left: 0,
      right: 0,
      width: 0,
      height: 20,
      x: 0,
      y: 200,
      toJSON: () => ({}),
    });

    expect(activeOutlineIdFromScroll(["a", "b"])).toBe("a");
  });
});

describe("scrollToArticleOutlineId", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    document.body.innerHTML = "";
  });

  it("scrolls so the target clears chrome offset", () => {
    const scrollTo = vi.fn();
    vi.stubGlobal("scrollTo", scrollTo);
    Object.defineProperty(window, "scrollY", { value: 200, configurable: true });

    const el = document.createElement("h2");
    el.id = "intro";
    document.body.appendChild(el);
    vi.spyOn(el, "getBoundingClientRect").mockReturnValue({
      top: 300,
      bottom: 340,
      left: 0,
      right: 0,
      width: 0,
      height: 40,
      x: 0,
      y: 300,
      toJSON: () => ({}),
    });

    scrollToArticleOutlineId("intro");

    expect(scrollTo).toHaveBeenCalledWith({
      top: 200 + 300 - ARTICLE_OUTLINE_SCROLL_OFFSET_PX,
      behavior: "smooth",
    });
  });
});
