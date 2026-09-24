import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "../../../../../test/renderWithUi.js";
import { SiteHeader } from "./SiteHeader.js";

describe("SiteHeader", () => {
  it("renders main header landmark", () => {
    renderWithUi(
      <SiteHeader siteName="Moto125.cc" navItems={[{ key: "motos", label: "Motos", href: "/motos" }]} id="main-header" />,
    );
    expect(document.getElementById("main-header")).toBeInTheDocument();
  });
});
