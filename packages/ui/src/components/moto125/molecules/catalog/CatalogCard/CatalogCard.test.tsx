import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { CatalogCard } from "./CatalogCard.js";

describe("CatalogCard", () => {
  it("links the whole card with the aria label and shows the title", () => {
    renderWithUi(
      <CatalogCard
        href="/moto/1"
        ariaLabel="Honda CB125R — 2021"
        title="Honda CB125R"
      />,
    );
    const link = screen.getByRole("link", { name: "Honda CB125R — 2021" });
    expect(link.getAttribute("href")).toBe("/moto/1");
    expect(screen.getByTitle("Honda CB125R").textContent).toBe("Honda CB125R");
  });

  it("renders badges and title suffix", () => {
    renderWithUi(
      <CatalogCard
        href="/x"
        ariaLabel="x"
        title="Naked"
        titleSuffix="2021"
        badge="3.999 €"
        cornerBadge="Nuevo"
      />,
    );
    expect(screen.getByText("2021")).toBeTruthy();
    expect(screen.getByText("3.999 €")).toBeTruthy();
    expect(screen.getByText("Nuevo")).toBeTruthy();
  });

  it("uses the title as image alt by default", () => {
    renderWithUi(
      <CatalogCard
        href="/x"
        ariaLabel="x"
        title="Honda"
        imageUrl="/logo.png"
        imageFit="logo"
      />,
    );
    expect(screen.getByAltText("Honda")).toBeTruthy();
  });

  it("shows a placeholder only for logos without image", () => {
    const { container, rerender } = renderWithUi(
      <CatalogCard href="/x" ariaLabel="x" title="Honda" imageFit="logo" />,
    );
    expect(container.querySelector("img")).toBeNull();
    expect(container.querySelector("[aria-hidden]")).toBeTruthy();
    rerender(
      <CatalogCard href="/x" ariaLabel="x" title="Moto" imageFit="cover" />,
    );
    expect(container.querySelector("img")).toBeNull();
  });

  it("leads to the test by its seal", () => {
    renderWithUi(
      <CatalogCard
        href="/moto/1"
        ariaLabel="Sérac 125"
        title="Sérac 125"
        stamp={{
          href: "/prueba-serac",
          label: "Probada",
          ariaLabel: "Probada por moto125: leer la prueba",
        }}
      />,
    );
    expect(screen.getByRole("link", { name: "Sérac 125" })).toHaveAttribute(
      "href",
      "/moto/1",
    );
    expect(
      screen.getByRole("link", { name: "Probada por moto125: leer la prueba" }),
    ).toHaveAttribute("href", "/prueba-serac");
  });
});
