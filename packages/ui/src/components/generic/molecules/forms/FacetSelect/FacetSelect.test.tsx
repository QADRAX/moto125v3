import { describe, expect, it, vi } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { FacetSelect } from "./FacetSelect.js";

describe("FacetSelect", () => {
  it("renders label, all option, and facet options", () => {
    renderWithUi(
      <FacetSelect
        label="Tipo"
        name="type"
        allLabel="Todas"
        options={[
          { value: "a", label: "Alpha", count: 2 },
          { value: "b", label: "Beta", count: 0 },
        ]}
      />,
    );
    expect(screen.getByText("Tipo")).toBeInTheDocument();
    expect(screen.getByRole("option", { name: "Todas" })).toBeInTheDocument();
    expect(
      screen.getByRole("option", { name: "Alpha (2)" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("option", { name: "Beta (0)" })).toBeDisabled();
  });

  it("calls onChange with selected value", () => {
    const onChange = vi.fn();
    renderWithUi(
      <FacetSelect
        label="Tipo"
        name="type"
        onChange={onChange}
        options={[{ value: "a", label: "Alpha", count: 1 }]}
      />,
    );
    const select = screen.getByLabelText("Tipo") as HTMLSelectElement;
    select.value = "a";
    select.dispatchEvent(new Event("change", { bubbles: true }));
    expect(onChange).toHaveBeenCalled();
  });
});
