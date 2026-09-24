import { describe, expect, it } from "vitest";
import { renderWithUi, screen, waitFor } from "../../../../../test/renderWithUi.js";
import { Stack } from "./Stack.js";

describe("Stack", () => {
  it("renders without crash", () => {
    renderWithUi(<Stack>One</Stack>);
  });

  it("renders stacked children", () => {
    renderWithUi(
      <Stack>
        <span>First</span>
        <span>Second</span>
      </Stack>,
    );
    expect(screen.getByText("First")).toBeInTheDocument();
    expect(screen.getByText("Second")).toBeInTheDocument();
  });
});
