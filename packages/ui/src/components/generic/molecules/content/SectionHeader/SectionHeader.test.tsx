import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "../../../../../test/renderWithUi.js";
import { SectionHeader } from "./SectionHeader.js";

describe("SectionHeader", () => {
  it("renders section title", () => {
    renderWithUi(<SectionHeader>Prestaciones</SectionHeader>);
    expect(screen.getByRole("heading", { name: "Prestaciones" })).toBeInTheDocument();
  });
});
