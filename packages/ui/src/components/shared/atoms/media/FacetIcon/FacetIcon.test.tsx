import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { FacetIcon } from "./FacetIcon.js";

describe("FacetIcon", () => {
  it("renders initials fallback for tile variant", () => {
    renderWithUi(<FacetIcon label="Honda" />);
    expect(screen.getByText("HO")).toBeInTheDocument();
  });

  it("renders initials fallback for plain variant without icon", () => {
    renderWithUi(<FacetIcon label="Honda" variant="plain" />);
    expect(screen.getByText("HO")).toBeInTheDocument();
  });
});
