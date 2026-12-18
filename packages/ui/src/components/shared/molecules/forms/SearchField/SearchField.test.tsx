import { describe, expect, it, vi } from "vitest";
import { renderWithUi, screen, userEvent } from "@/__test__/renderWithUi.js";
import { SearchField } from "./SearchField.js";

describe("SearchField", () => {
  const labels = { field: "Search", placeholder: "Search…", clear: "Clear" };

  it("clears the text and returns focus to the input", async () => {
    const onValueChange = vi.fn();
    renderWithUi(
      <SearchField value="abc" onValueChange={onValueChange} labels={labels} />,
    );
    await userEvent.click(screen.getByRole("button", { name: "Clear" }));
    expect(onValueChange).toHaveBeenCalledWith("");
    expect(screen.getByRole("searchbox", { name: "Search" })).toHaveFocus();
  });

  it("has no clear button when empty", () => {
    renderWithUi(
      <SearchField value="" onValueChange={() => undefined} labels={labels} />,
    );
    expect(screen.queryByRole("button", { name: "Clear" })).toBeNull();
  });
});
