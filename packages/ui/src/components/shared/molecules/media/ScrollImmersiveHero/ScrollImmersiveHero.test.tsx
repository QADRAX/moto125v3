import { afterEach, describe, expect, it, vi } from "vitest";
import { fireEvent } from "@testing-library/react";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { ScrollImmersiveHero } from "./ScrollImmersiveHero.js";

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

  it("keeps the sticky scrub and leaves the track height to CSS", () => {
    window.matchMedia = vi.fn(() => ({
      matches: true,
    })) as unknown as typeof window.matchMedia;
    const { container } = renderWithUi(
      <ScrollImmersiveHero src="https://example.com/cover.jpg" alt="Portada">
        <h1>Titular</h1>
      </ScrollImmersiveHero>,
    );
    const track = container.querySelector<HTMLElement>(
      "[data-scroll-immersive-track]",
    )!;
    const stage = container.querySelector<HTMLElement>(
      "[data-scroll-immersive-stage]",
    )!;
    expect(stage.style.position).toBe("sticky");
    expect(track.style.height).not.toMatch(/px$/);
  });
});

describe("ScrollImmersiveHero scroll cue", () => {
  it("scrolls to the content when pressed", () => {
    const scrollTo = vi.spyOn(window, "scrollTo").mockImplementation(() => {});
    renderWithUi(
      <ScrollImmersiveHero alt="Portada" scrollCueLabel="Leer artículo">
        <h1>Titular</h1>
      </ScrollImmersiveHero>,
    );
    // By text: jsdom has no layout, so the scrub reads as finished and the cue
    // is hidden from the accessibility tree.
    fireEvent.click(screen.getByText("Leer artículo"));
    expect(scrollTo).toHaveBeenCalledWith(
      expect.objectContaining({ behavior: "smooth" }),
    );
    scrollTo.mockRestore();
  });

  it("is absent without a label", () => {
    renderWithUi(
      <ScrollImmersiveHero alt="Portada">
        <h1>Titular</h1>
      </ScrollImmersiveHero>,
    );
    expect(screen.queryByRole("button", { hidden: true })).toBeNull();
  });
});
