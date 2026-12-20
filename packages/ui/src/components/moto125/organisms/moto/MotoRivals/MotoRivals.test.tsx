import { describe, expect, it } from "vitest";
import { compareMotos } from "@moto125/ui-fixtures/compareMotos";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { MotoRivals } from "./MotoRivals.js";

const [moto, ...rivals] = compareMotos;

describe("MotoRivals", () => {
  it("links to the comparison with each rival, this moto first", () => {
    renderWithUi(<MotoRivals motoId={moto!.id} rivals={rivals} />);
    expect(
      screen.getByRole("heading", { level: 2, name: "Compárala con" }),
    ).toBeInTheDocument();
    expect(
      screen.getAllByRole("link").map((link) => link.getAttribute("href")),
    ).toEqual(rivals.map(({ id }) => `/comparador/${moto!.id}-${id}`));
  });

  it("renders nothing without rivals", () => {
    const { container } = renderWithUi(
      <MotoRivals motoId={moto!.id} rivals={[]} />,
    );
    expect(container).toBeEmptyDOMElement();
  });
});
