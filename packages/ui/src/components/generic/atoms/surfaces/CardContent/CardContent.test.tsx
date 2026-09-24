import { describe, expect, it } from "vitest";
import { renderWithUi, screen, waitFor } from "../../../../../test/renderWithUi.js";
import { CardContent } from "./CardContent.js";

describe("CardContent", () => {
  it("renders without crash", () => {
    renderWithUi(<CardContent>Inner</CardContent>);
  });

  it("renders content text", () => {
    renderWithUi(<CardContent>Padded</CardContent>);
    expect(screen.getByText("Padded")).toBeInTheDocument();
  });
});
