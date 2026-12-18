import { describe, expect, it } from "vitest";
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
