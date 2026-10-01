import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { HeaderNav } from "./HeaderNav.js";

describe("HeaderNav", () => {
  it("renders primary nav link", () => {
    renderWithUi(
      <HeaderNav items={[{ key: "motos", label: "Motos", href: "/motos" }]} />,
    );
    expect(screen.getByRole("link", { name: "Motos" })).toBeInTheDocument();
  });
});
