import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { GroupLabel } from "./GroupLabel.js";

describe("GroupLabel", () => {
  it("renders label and count", () => {
    renderWithUi(<GroupLabel label="Scooter" count={3} />);
    expect(screen.getByText("Scooter")).toBeInTheDocument();
    expect(screen.getByText("· 3")).toBeInTheDocument();
  });

  it("links the title when href is set", () => {
    renderWithUi(
      <GroupLabel label="Scooter" count={2} href="/motos/scooter" />,
    );
    expect(
      screen.getByRole("link", { name: /scooter/i }),
    ).toHaveAttribute("href", "/motos/scooter");
  });
});
