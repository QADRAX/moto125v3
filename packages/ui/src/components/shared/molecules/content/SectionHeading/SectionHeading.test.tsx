import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { SectionHeading } from "./SectionHeading.js";

describe("SectionHeading", () => {
  it("keeps count and action out of the heading name", () => {
    renderWithUi(
      <SectionHeading count={13} action={<a href="/todos">Ver todos</a>}>
        Modelos
      </SectionHeading>,
    );
    expect(
      screen.getByRole("heading", { level: 2, name: "Modelos" }),
    ).toBeInTheDocument();
    expect(screen.getByText("13")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Ver todos" })).toBeInTheDocument();
  });
});
