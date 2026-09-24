import { describe, expect, it } from "vitest";
import { renderWithUi, screen, waitFor } from "../../../../../test/renderWithUi.js";
import { Figure } from "./Figure.js";

describe("Figure", () => {
  it("renders without crash", () => {
    renderWithUi(
      <Figure caption="Cap">
        <img src="/x.jpg" alt="x" />
      </Figure>,
    );
  });

  it("renders caption in figcaption", () => {
    renderWithUi(
      <Figure caption="Photo credit">
        <img src="/x.jpg" alt="x" />
      </Figure>,
    );
    expect(screen.getByText("Photo credit")).toBeInTheDocument();
  });
});
