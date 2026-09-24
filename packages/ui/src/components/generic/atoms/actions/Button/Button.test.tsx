import { describe, expect, it } from "vitest";
import { renderWithUi, screen, waitFor } from "../../../../../test/renderWithUi.js";
import { Button } from "./Button.js";

describe("Button", () => {
  it("renders without crash", () => {
    renderWithUi(<Button>Save</Button>);
  });

  it("renders a button with accessible name", () => {
    renderWithUi(<Button>Save</Button>);
    expect(screen.getByRole("button", { name: "Save" })).toBeInTheDocument();
  });
});
