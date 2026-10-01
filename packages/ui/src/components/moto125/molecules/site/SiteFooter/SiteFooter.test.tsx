import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { SiteFooter } from "./SiteFooter.js";

describe("SiteFooter", () => {
  it("renders brand and a single meta row", () => {
    renderWithUi(
      <SiteFooter
        siteName="Moto125.cc"
        siteDescription="Motos 125"
        logoUrl="/logo.svg"
        navLinks={[{ href: "/legal", label: "Aviso legal" }]}
        bottom={{ version: "0.1.0" }}
      />,
    );
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Moto125.cc" })).toBeTruthy();
    expect(screen.getByText("Motos 125")).toBeTruthy();
    expect(screen.getByText(/© \d{4} Moto125\.cc/)).toBeTruthy();
    expect(screen.getByText("v0.1.0")).toBeTruthy();
    expect(screen.getByRole("link", { name: "Aviso legal" })).toBeTruthy();
  });
});
