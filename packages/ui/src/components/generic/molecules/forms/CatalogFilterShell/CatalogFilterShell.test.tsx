import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { CatalogFilterShell } from "./CatalogFilterShell.js";

describe("CatalogFilterShell", () => {
  it("renders children", () => {
    renderWithUi(
      <CatalogFilterShell aria-label="Filters">
        <span>content</span>
      </CatalogFilterShell>,
    );
    expect(screen.getByLabelText("Filters")).toBeInTheDocument();
    expect(screen.getByText("content")).toBeInTheDocument();
  });

  it("renders embedded without sticky chrome", () => {
    renderWithUi(
      <CatalogFilterShell embedded aria-label="Embedded">
        inside
      </CatalogFilterShell>,
    );
    expect(screen.getByLabelText("Embedded")).toHaveTextContent("inside");
  });
});
