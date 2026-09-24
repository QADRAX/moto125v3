import { describe, expect, it } from "vitest";
import { renderWithUi, screen, waitFor } from "../../../../../test/renderWithUi.js";
import { Badge } from "./Badge.js";

describe("Badge", () => {
  it("renders without crash", () => {
    renderWithUi(<Badge>New</Badge>);
  });

  it("shows badge text", () => {
    renderWithUi(<Badge variant="outlined">Euro 5</Badge>);
    expect(screen.getByText("Euro 5")).toBeInTheDocument();
  });
});
