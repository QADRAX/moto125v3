import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { FilterChip } from "./FilterChip.js";

describe("FilterChip", () => {
  it("renders a button chip by default", () => {
    renderWithUi(<FilterChip>A1</FilterChip>);
    expect(screen.getByRole("button", { name: /A1/ })).toBeInTheDocument();
  });

  it("renders as a link when href is set", () => {
    renderWithUi(
      <FilterChip href="/motos?normativa=A1" selected>
        A1
      </FilterChip>,
    );
    expect(screen.getByRole("link", { name: /A1/ })).toHaveAttribute(
      "href",
      "/motos?normativa=A1",
    );
  });
});
