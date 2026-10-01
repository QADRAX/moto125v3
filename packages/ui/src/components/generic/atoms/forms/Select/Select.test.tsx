import { describe, expect, it, vi } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { Select } from "./Select.js";
import { Option } from "../Option/Option.js";

describe("Select", () => {
  it("renders options", () => {
    renderWithUi(
      <Select aria-label="Brand" name="brand">
        <Option value="">All</Option>
        <Option value="a">Alpha</Option>
      </Select>,
    );
    expect(screen.getByLabelText("Brand")).toBeInstanceOf(HTMLSelectElement);
    expect(screen.getByRole("option", { name: "Alpha" })).toBeInTheDocument();
  });

  it("calls onChange", () => {
    const onChange = vi.fn();
    renderWithUi(
      <Select
        aria-label="Brand"
        name="brand"
        onChange={onChange}
        defaultValue=""
      >
        <Option value="">All</Option>
        <Option value="a">Alpha</Option>
      </Select>,
    );
    const el = screen.getByLabelText("Brand") as HTMLSelectElement;
    el.value = "a";
    el.dispatchEvent(new Event("change", { bubbles: true }));
    expect(onChange).toHaveBeenCalled();
  });
});
