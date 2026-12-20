import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { ColumnSet } from "./ColumnSet.js";

describe("ColumnSet", () => {
  it("passes the column count to CSS", () => {
    renderWithUi(
      <ColumnSet columns={3} data-testid="set">
        <span>a</span>
      </ColumnSet>,
    );
    const set = screen.getByTestId("set");
    expect(set.style.getPropertyValue("--columns")).toBe("3");
  });

  it("can be a sticky table row", () => {
    renderWithUi(
      <ColumnSet columns={2} variant="table" sticky role="row">
        <span role="rowheader">a</span>
      </ColumnSet>,
    );
    expect(screen.getByRole("row").className).toContain("sticky");
  });
});
