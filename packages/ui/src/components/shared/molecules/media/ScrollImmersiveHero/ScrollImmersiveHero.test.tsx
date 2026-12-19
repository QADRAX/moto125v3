import { act } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { ScrollImmersiveHero } from "./ScrollImmersiveHero.js";
import { SCROLL_IMMERSIVE_COMPACT_QUERY } from "./ScrollImmersiveHero.constants.js";

describe("ScrollImmersiveHero", () => {
  it("renders track, stage, media and overlay", () => {
    const { container } = renderWithUi(
      <ScrollImmersiveHero
        src="https://example.com/cover.jpg"
        alt="Portada demo"
      >
        <h1>Titular</h1>
      </ScrollImmersiveHero>,
    );
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Titular",
    );
    expect(
      container.querySelector("[data-scroll-immersive-track]"),
    ).toBeTruthy();
    expect(
      container.querySelector("[data-scroll-immersive-stage]"),
    ).toBeTruthy();
    expect(
      container.querySelector("[data-scroll-immersive-media]"),
    ).toBeTruthy();
    expect(
      container.querySelector("[data-scroll-immersive-overlay]"),
    ).toBeTruthy();
  });

  it("wraps stage in a link when href is set", () => {
    renderWithUi(
      <ScrollImmersiveHero
        src="https://example.com/cover.jpg"
        alt="Portada"
        href="/articulos/demo"
        linkAriaLabel="Ir al artículo"
      >
        <h2>Hero</h2>
      </ScrollImmersiveHero>,
    );
    expect(
      screen.getByRole("link", { name: "Ir al artículo" }),
    ).toHaveAttribute("href", "/articulos/demo");
  });
});

describe("ScrollImmersiveHero on compact viewports", () => {
  const original = window.matchMedia;
  afterEach(() => {
    window.matchMedia = original;
  });

  function mockCompact(initial: boolean) {
    const listeners = new Set<() => void>();
    const state = { matches: initial };
    window.matchMedia = vi.fn((query: string) => ({
      get matches() {
        return query === SCROLL_IMMERSIVE_COMPACT_QUERY && state.matches;
      },
      media: query,
      addEventListener: (_: string, cb: () => void) => listeners.add(cb),
      removeEventListener: (_: string, cb: () => void) => listeners.delete(cb),
    })) as unknown as typeof window.matchMedia;
    return (matches: boolean) =>
      act(() => {
        state.matches = matches;
        listeners.forEach((cb) => cb());
      });
  }

  function renderHero() {
    const { container } = renderWithUi(
      <ScrollImmersiveHero src="https://example.com/cover.jpg" alt="Portada">
        <h1>Titular</h1>
      </ScrollImmersiveHero>,
    );
    const get = (name: string) =>
      container.querySelector<HTMLElement>(`[data-scroll-immersive-${name}]`)!;
    return { track: get("track"), stage: get("stage"), media: get("media") };
  }

  it("leaves layout to CSS: no sticky stage, blur or tall track", () => {
    mockCompact(true);
    const { track, stage, media } = renderHero();
    expect(stage.style.position).toBe("");
    expect(media.style.filter).toBe("");
    expect(track.style.height).toBe("");
  });

  it("clears and restores the scrub when the viewport changes", () => {
    const setCompact = mockCompact(false);
    const { track, stage, media } = renderHero();
    expect(stage.style.position).toBe("sticky");
    expect(media.style.filter).not.toBe("");

    setCompact(true);
    expect(stage.style.position).toBe("");
    expect(media.style.filter).toBe("");
    expect(track.style.height).toBe("");

    setCompact(false);
    expect(stage.style.position).toBe("sticky");
  });
});
