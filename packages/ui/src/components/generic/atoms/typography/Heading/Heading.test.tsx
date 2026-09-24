import { describe, expect, it } from "vitest";
import { renderWithUi, screen, waitFor } from "../../../../../test/renderWithUi.js";
import { Heading } from "./Heading.js";

describe("Heading", () => {
  it("renders without crash", () => {
    renderWithUi(<Heading>Title</Heading>);
  });

  it("renders heading level", () => {
    renderWithUi(<Heading level={1}>Main</Heading>);
    expect(screen.getByRole("heading", { level: 1, name: "Main" })).toBeInTheDocument();
  });
});
