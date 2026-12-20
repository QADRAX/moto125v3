import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { Breadcrumbs } from "./Breadcrumbs.js";

describe("Breadcrumbs", () => {
  it("renders trail items", () => {
    renderWithUi(
      <Breadcrumbs
        items={[
          { label: "Inicio", href: "/" },
          { label: "Motos", href: "/motos" },
          { label: "Yamaha" },
        ]}
      />,
    );
    expect(screen.getByLabelText("Breadcrumb")).toBeTruthy();
    expect(screen.getAllByText("Yamaha").length).toBeGreaterThan(0);
  });

  it("shows the icon of a link, named after its label", () => {
    renderWithUi(
      <Breadcrumbs
        items={[
          { label: "Inicio", href: "/", icon: <svg data-testid="house" /> },
          { label: "Motos" },
        ]}
      />,
    );
    const [home] = screen.getAllByRole("link", { name: "Inicio" });
    expect(home).toHaveAttribute("href", "/");
    expect(home).toContainElement(screen.getAllByTestId("house")[0]!);
    expect(screen.queryByText("Inicio")).toBeNull();
  });

  it("exposes a fixed-height rail for inline/compact layers", () => {
    renderWithUi(
      <Breadcrumbs
        items={[
          { label: "Artículos", href: "/articulos" },
          { label: "Pruebas", href: "/articulos/tipo/pruebas" },
          { label: "Prueba Trail Enduro Yamaha WR125R" },
        ]}
      />,
    );
    const rail = document.querySelector("[data-breadcrumb-rail]");
    expect(rail).toBeTruthy();
    expect(rail?.getAttribute("data-breadcrumb-compact")).toMatch(/true|false/);
    expect(document.querySelector('[data-breadcrumb-layer="inline"]')).toBeTruthy();
    expect(
      document.querySelector('[data-breadcrumb-layer="compact"]'),
    ).toBeTruthy();
  });
});
