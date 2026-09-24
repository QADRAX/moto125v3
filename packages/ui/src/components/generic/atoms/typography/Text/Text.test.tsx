import { describe, expect, it } from "vitest";
import { renderWithUi, screen, waitFor } from "../../../../../test/renderWithUi.js";
import { Text } from "./Text.js";

describe("Text", () => {
  it("renders without crash", () => {
    renderWithUi(<Text>Body</Text>);
  });

  it("renders paragraph text by default", () => {
    renderWithUi(<Text>Body copy</Text>);
    expect(screen.getByText("Body copy").tagName).toBe("P");
  });
});
