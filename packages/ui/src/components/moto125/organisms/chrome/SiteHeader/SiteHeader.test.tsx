import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "../../../../../test/renderWithUi.js";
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
