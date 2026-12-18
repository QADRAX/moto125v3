import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { SectionNav } from "./SectionNav.js";

describe("SectionNav", () => {
  it("links to each section and marks the one being read", () => {
    renderWithUi(
      <>
        <SectionNav
          ariaLabel="Secciones"
          items={[
            { id: "modelos", label: "Modelos", count: 13 },
            { id: "articulos", label: "Artículos" },
          ]}
        />
        <section id="modelos" />
      </>,
    );
    expect(
      screen.getByRole("navigation", { name: "Secciones" }),
    ).toBeInTheDocument();
    const models = screen.getByRole("link", { name: /Modelos\s*13/ });
    expect(models).toHaveAttribute("href", "#modelos");
    expect(models).toHaveAttribute("aria-current", "location");
    expect(screen.getByRole("link", { name: "Artículos" })).not.toHaveAttribute(
      "aria-current",
    );
  });
});
