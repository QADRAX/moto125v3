import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { Pagination } from "./Pagination.js";

describe("Pagination", () => {
  it("renders page links", () => {
    renderWithUi(
      <Pagination baseHref="/articulos" page={2} totalPages={5} />,
    );
    expect(screen.getByLabelText("Paginación")).toBeTruthy();
    expect(screen.getByRole("link", { name: "Anterior" })).toBeTruthy();
  });

  it("merges slotProps on root", () => {
    renderWithUi(
      <Pagination
        baseHref="/articulos"
        page={2}
        totalPages={5}
        slotProps={{ root: { "data-testid": "pagination-root" } }}
      />,
    );
    expect(screen.getByTestId("pagination-root")).toBeTruthy();
  });

  it("hides when single page", () => {
    const { container } = renderWithUi(
      <Pagination baseHref="/articulos" page={1} totalPages={1} />,
    );
    expect(container.querySelector("nav")).toBeNull();
  });
});
