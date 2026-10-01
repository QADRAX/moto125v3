import { describe, expect, it, vi } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { CatalogFilterClear } from "./CatalogFilterClear.js";

describe("CatalogFilterClear", () => {
  it("renders and handles click", () => {
    const onClick = vi.fn();
    renderWithUi(
      <CatalogFilterClear onClick={onClick}>Clear</CatalogFilterClear>,
    );
    screen.getByRole("button", { name: "Clear" }).click();
    expect(onClick).toHaveBeenCalled();
  });
});
