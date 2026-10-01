import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { SiteHeader } from "./SiteHeader.js";

describe("SiteHeader", () => {
  it("renders site header landmark", () => {
    renderWithUi(
      <SiteHeader
        siteName="Moto125.cc"
        navItems={[{ key: "motos", label: "Motos", href: "/motos" }]}
      />,
    );
    expect(screen.getByRole("banner")).toBeInTheDocument();
  });
});
