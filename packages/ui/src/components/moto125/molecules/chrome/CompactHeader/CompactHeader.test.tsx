import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { CompactHeader } from "./CompactHeader.js";

describe("CompactHeader", () => {
  it("renders compact site header", () => {
    renderWithUi(
      <CompactHeader
        siteName="Moto125.cc"
        navItems={[{ key: "motos", label: "Motos", href: "/motos" }]}
      />,
    );
    expect(screen.getByText("Motos")).toBeInTheDocument();
  });
});
