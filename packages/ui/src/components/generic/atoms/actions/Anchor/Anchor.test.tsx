import { describe, expect, it } from "vitest";
import { renderWithUi, screen, waitFor } from "../../../../../test/renderWithUi.js";
import { Anchor } from "./Anchor.js";

describe("Anchor", () => {
  it("renders without crash", () => {
    renderWithUi(<Anchor href="/test">Link</Anchor>);
  });

  it("renders a link with href", () => {
    renderWithUi(<Anchor href="/test">Link</Anchor>);
    expect(screen.getByRole("link", { name: "Link" })).toHaveAttribute("href", "/test");
  });
});
