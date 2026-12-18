import { describe, expect, it } from "vitest";
import { fireEvent } from "@testing-library/react";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { motoDetailFull } from "@moto125/ui-fixtures/loaders.js";
import { MotoAlternatives } from "./MotoAlternatives.js";

const moto = (id: string) => ({
  ...motoDetailFull,
  documentId: id,
  moto125Id: id,
});

describe("MotoAlternatives", () => {
  it("switches between criteria, each with its own full list", () => {
    renderWithUi(
      <MotoAlternatives
        id="alternativas"
        groups={[
          {
            id: "type",
            label: "Moto naked",
            motos: [moto("1")],
            allHref: "/t",
          },
          {
            id: "brand",
            label: "Más de Honda",
            motos: [moto("2")],
            allHref: "/b",
          },
        ]}
      />,
    );
    expect(screen.getByRole("link", { name: "Ver todas" })).toHaveAttribute(
      "href",
      "/t",
    );
    fireEvent.click(screen.getByRole("button", { name: "Más de Honda" }));
    expect(screen.getByRole("link", { name: "Ver todas" })).toHaveAttribute(
      "href",
      "/b",
    );
    expect(document.querySelector('a[href="/moto/2"]')).not.toBeNull();
    expect(document.querySelector('a[href="/moto/1"]')).toBeNull();
  });

  it("names the only group as text instead of offering one chip", () => {
    renderWithUi(
      <MotoAlternatives
        id="alternativas"
        groups={[
          { id: "type", label: "Moto naked", motos: [] },
          { id: "brand", label: "Más de Honda", motos: [moto("2")] },
        ]}
      />,
    );
    expect(screen.getByText("Más de Honda")).toBeInTheDocument();
    expect(screen.queryByRole("button")).toBeNull();
  });

  it("renders nothing when every group is empty", () => {
    const { container } = renderWithUi(
      <MotoAlternatives
        id="alternativas"
        groups={[{ id: "type", label: "Moto naked", motos: [] }]}
      />,
    );
    expect(container).toBeEmptyDOMElement();
  });
});
