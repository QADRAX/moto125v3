import { describe, expect, it } from "vitest";
import { renderWithUi, screen, waitFor } from "../../../../../test/renderWithUi.js";
import { Container } from "./Container.js";

describe("Container", () => {
  it("renders without crash", () => {
    renderWithUi(<Container>Page</Container>);
  });

  it("renders container content", () => {
    renderWithUi(<Container>Page width</Container>);
    expect(screen.getByText("Page width")).toBeInTheDocument();
  });
});
