import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { DialogSection } from "./DialogSection.js";

describe("DialogSection", () => {
  it("scrolls the body and keeps the footer fixed", () => {
    renderWithUi(
      <>
        <DialogSection>Body</DialogSection>
        <DialogSection variant="footer">Footer</DialogSection>
      </>,
    );
    expect(screen.getByText("Body").className).toContain("overflow-y-auto");
    expect(screen.getByText("Footer").className).toContain("shrink-0");
  });
});
