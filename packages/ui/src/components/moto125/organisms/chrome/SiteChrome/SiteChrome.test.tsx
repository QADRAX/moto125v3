import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "../../../../../test/renderWithUi.js";
import { SiteChrome } from "./SiteChrome.js";

describe("SiteChrome", () => {
  it("renders site header landmark", () => {
    renderWithUi(
      <SiteChrome siteName="Moto125.cc" navItems={[{ key: "motos", label: "Motos", href: "/motos" }]} />,
    );
    expect(screen.getByRole("banner")).toBeInTheDocument();
  });
});
