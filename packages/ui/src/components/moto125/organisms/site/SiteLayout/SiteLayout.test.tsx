import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { SiteLayout } from "./SiteLayout.js";

describe("SiteLayout", () => {
  it("renders page shell with children", () => {
    renderWithUi(
      <SiteLayout
        siteName="Moto125.cc"
        navItems={[{ key: "motos", label: "Motos", href: "/motos" }]}
      >
        <div>Página demo</div>
      </SiteLayout>,
    );
    expect(screen.getByText("Página demo")).toBeInTheDocument();
  });
});
