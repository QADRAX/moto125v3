import { describe, expect, it } from "vitest";
import { renderWithUi } from "../../../../../test/renderWithUi.js";
import { MainHeader } from "./MainHeader.js";

describe("MainHeader", () => {
  it("renders main header landmark", () => {
    renderWithUi(
      <MainHeader
        siteName="Moto125.cc"
        navItems={[{ key: "motos", label: "Motos", href: "/motos" }]}
        id="main-header"
      />,
    );
    expect(document.getElementById("main-header")).toBeInTheDocument();
  });
});
