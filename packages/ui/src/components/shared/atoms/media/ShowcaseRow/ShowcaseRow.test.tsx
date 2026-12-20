import { describe, expect, it } from "vitest";
import { renderWithUi } from "@/__test__/renderWithUi.js";
import { ShowcaseRow } from "./ShowcaseRow.js";
import { slidesAround } from "./ShowcaseRow.utils.js";

const slides = ["a", "b", "c", "d", "e"].map((id) => ({
  id,
  name: `Moto ${id}`,
  src: `/${id}.webp`,
}));
const ids = (current: number, list = slides) =>
  slidesAround({ slides: list, current }).map(({ slide }) => slide.id);

describe("ShowcaseRow", () => {
  it("only loads the slide on show and its neighbours", () => {
    expect(ids(0)).toEqual(["a", "b", "e"]);
    expect(ids(2)).toEqual(["b", "c", "d"]);
    expect(ids(0, slides.slice(0, 1))).toEqual(["a"]);
  });

  it("shows one name per column", () => {
    const { container } = renderWithUi(
      <ShowcaseRow
        mark="VS"
        columns={[
          { slides: slides.slice(0, 2), current: 1 },
          { slides: slides.slice(2), current: 0 },
        ]}
      />,
    );
    const shown = [...container.querySelectorAll('[aria-hidden="false"]')];
    expect(shown.map((slide) => slide.textContent)).toEqual([
      "Moto b",
      "Moto c",
    ]);
  });
});
