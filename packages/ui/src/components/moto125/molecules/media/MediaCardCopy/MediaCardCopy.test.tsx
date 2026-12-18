import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { MediaCardCopy } from "./MediaCardCopy.js";

const item = {
  href: "/x",
  title: "Prueba CB125R",
  meta: "3 oct 2026",
  badgeLabel: "PRUEBAS",
};

describe("MediaCardCopy", () => {
  it("renders title, meta and badge in order", () => {
    const { container } = renderWithUi(
      <MediaCardCopy
        item={item}
        tone="editorial"
        titleLevel={3}
        titleAppearance="cardEmphasis"
      />,
    );
    expect(
      screen.getByRole("heading", { level: 3, name: item.title }),
    ).toBeTruthy();
    const text = container.textContent ?? "";
    expect(text.indexOf(item.title)).toBeLessThan(text.indexOf(item.meta));
    expect(text.indexOf(item.meta)).toBeLessThan(text.indexOf(item.badgeLabel));
  });

  it("omits the meta row when there is no meta or badge", () => {
    const { container } = renderWithUi(
      <MediaCardCopy
        item={{ href: "/x", title: "Solo título" }}
        tone="featured"
        titleLevel={2}
        titleAppearance="hero"
      />,
    );
    expect(container.querySelector("p")).toBeNull();
  });
});
