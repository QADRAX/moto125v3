import { describe, expect, it, vi } from "vitest";
import { renderWithUi, screen, userEvent } from "@/__test__/renderWithUi.js";
import * as React from "react";
import type { SearchDialogProps } from "./SearchDialog.type.js";
import { searchOptionId } from "./SearchDialog.utils.js";
import { SearchDialog } from "./SearchDialog.js";

describe("SearchDialog", () => {
  const labels = {
    title: "Search",
    field: "Search",
    placeholder: "Search…",
    clear: "Clear",
    close: "Close",
  };

  function Harness(props: Partial<SearchDialogProps>) {
    const [open, setOpen] = React.useState(false);
    const [query, setQuery] = React.useState("");
    const [activeIndex, setActiveIndex] = React.useState(-1);
    return (
      <>
        <button onClick={() => setOpen(true)}>Trigger</button>
        <SearchDialog
          open={open}
          onOpenChange={setOpen}
          query={query}
          onQueryChange={setQuery}
          onSubmit={() => undefined}
          optionCount={2}
          activeIndex={activeIndex}
          onActiveIndexChange={setActiveIndex}
          labels={labels}
          {...props}
        />
      </>
    );
  }

  it("focuses the field, traps Tab and restores focus on Escape", async () => {
    renderWithUi(<Harness />);
    const trigger = screen.getByRole("button", { name: "Trigger" });
    await userEvent.click(trigger);
    expect(screen.getByRole("dialog", { name: "Search" })).toBeTruthy();
    expect(screen.getByRole("combobox")).toHaveFocus();
    await userEvent.tab();
    expect(screen.getByRole("button", { name: "Close" })).toHaveFocus();
    await userEvent.tab();
    expect(screen.getByRole("combobox")).toHaveFocus();
    await userEvent.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(trigger).toHaveFocus();
  });

  it("opens with / and Ctrl+K", async () => {
    renderWithUi(<Harness />);
    await userEvent.keyboard("/");
    expect(screen.getByRole("combobox")).toHaveValue("");
    await userEvent.keyboard("{Escape}{Control>}k{/Control}");
    expect(screen.getByRole("dialog")).toBeTruthy();
  });

  it("moves through options with the arrows and selects with Enter", async () => {
    const onOptionSelect = vi.fn();
    renderWithUi(<Harness onOptionSelect={onOptionSelect} />);
    await userEvent.keyboard("/{ArrowDown}{ArrowDown}");
    expect(screen.getByRole("combobox")).toHaveAttribute(
      "aria-activedescendant",
      searchOptionId("search-dialog", 1),
    );
    await userEvent.keyboard("{Enter}");
    expect(onOptionSelect).toHaveBeenCalledWith(1);
  });

  it("submits the trimmed text when nothing is highlighted", async () => {
    const onSubmit = vi.fn();
    renderWithUi(<Harness onSubmit={onSubmit} />);
    await userEvent.keyboard("/");
    await userEvent.type(screen.getByRole("combobox"), " honda {Enter}");
    expect(onSubmit).toHaveBeenCalledWith("honda");
  });
});
