import { describe, expect, it, vi } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { MobileDrawer } from "./MobileDrawer.js";

describe("MobileDrawer", () => {
  it("renders drawer navigation when open", () => {
    renderWithUi(
      <MobileDrawer
        open
        onClose={vi.fn()}
        siteName="Moto125.cc"
        items={[{ key: "motos", label: "Motos", href: "/motos" }]}
      />,
    );
    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });
});
