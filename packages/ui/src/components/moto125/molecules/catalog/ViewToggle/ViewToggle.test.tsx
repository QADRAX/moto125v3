import { describe, expect, it, vi } from "vitest";
import userEvent from "@testing-library/user-event";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { ViewToggle } from "./ViewToggle.js";

const labels = {
  grid: "Cuadrícula",
  list: "Lista",
  showGrid: "Ver en cuadrícula",
  showList: "Ver en lista",
};

describe("ViewToggle", () => {
  it.each([
    ["grid", "Ver en lista", "list"],
    ["list", "Ver en cuadrícula", "grid"],
  ] as const)("from %s offers the other view", async (value, name, next) => {
    const onChange = vi.fn();
    renderWithUi(
      <ViewToggle value={value} labels={labels} onChange={onChange} />,
    );
    await userEvent.setup().click(screen.getByRole("button", { name }));
    expect(onChange).toHaveBeenCalledWith(next);
  });
});
