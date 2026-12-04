import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { Grid } from "./Grid.js";

describe("Grid", () => {
  it("renders fixed columns", () => {
    renderWithUi(
      <Grid columns={2} columnsMd={3}>
        <div>a</div>
      </Grid>,
    );
    expect(screen.getByText("a")).toBeTruthy();
  });

  it("renders auto-fill min track", () => {
    renderWithUi(
      <Grid min="sm">
        <div>b</div>
      </Grid>,
    );
    expect(screen.getByText("b")).toBeTruthy();
  });
});
