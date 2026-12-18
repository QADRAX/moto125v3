import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { Kbd } from "./Kbd.js";

describe("Kbd", () => {
  it("renders a kbd element", () => {
    renderWithUi(<Kbd>Esc</Kbd>);
    expect(screen.getByText("Esc").tagName).toBe("KBD");
  });
});
