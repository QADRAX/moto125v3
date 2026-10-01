import { describe, expect, it, vi } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { MobileHeaderBar } from "./MobileHeaderBar.js";

describe("MobileHeaderBar", () => {
  it("renders menu toggle", () => {
    renderWithUi(
      <MobileHeaderBar
        siteName="Moto125.cc"
        menuOpen={false}
        onOpenMenu={vi.fn()}
        labels={{ openMenu: "Abrir menú" }}
      />,
    );
    expect(screen.getByRole("button", { name: /menú/i })).toBeInTheDocument();
  });
});
