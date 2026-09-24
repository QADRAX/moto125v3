import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from '@/__test__/renderWithUi.js';
import { Breadcrumbs } from "./Breadcrumbs.js";

describe("Breadcrumbs", () => {
  it("renders trail items", () => {
    renderWithUi(
      <Breadcrumbs
        items={[
          { label: "Inicio", href: "/" },
          { label: "Motos", href: "/motos" },
          { label: "Yamaha" },
        ]}
      />,
    );
    expect(screen.getByText("Yamaha")).toBeInTheDocument();
  });
});
