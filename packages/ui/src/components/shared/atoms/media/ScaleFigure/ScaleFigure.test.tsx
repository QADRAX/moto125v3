import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { ScaleFigure } from "./ScaleFigure.js";

describe("ScaleFigure", () => {
  it("stretches the object to its real size on the ground", () => {
    renderWithUi(
      <ScaleFigure
        width={2400}
        height={2080}
        person={{ height: 1700, leg: 830, x: 900 }}
        object={{
          src: "/type.png",
          crop: [0, 0, 1000, 600],
          sourceSize: [1000, 1000],
          x: 250,
          width: 2000,
          height: 1100,
        }}
        mark={800}
        label="Person next to a moto"
      />,
    );
    const figure = screen.getByRole("img", { name: "Person next to a moto" });
    const object = figure.querySelector("svg")!;
    expect(object).toHaveAttribute("y", "-1100");
    expect(object).toHaveAttribute("width", "2000");
  });

  it("only keeps the room without a scene", () => {
    const { container } = renderWithUi(
      <ScaleFigure width={2400} height={2080} />,
    );
    expect(screen.queryByRole("img")).toBeNull();
    expect(container.querySelector("svg")).toHaveAttribute(
      "viewBox",
      "0 -2080 2400 2080",
    );
  });
});
