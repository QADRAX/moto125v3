import { describe, expect, it } from "vitest";
import { compareMotos } from "@moto125/ui-fixtures/compareMotos";
import { renderWithUi, screen, userEvent } from "@/__test__/renderWithUi.js";
import { CompareView } from "./CompareView.js";

const loadMotos = () => Promise.resolve(compareMotos);

describe("CompareView", () => {
  it("names the comparison and shows every section", () => {
    renderWithUi(
      <CompareView motos={compareMotos.slice(0, 2)} loadMotos={loadMotos} />,
    );
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Sérac R 125 / Volta Norte City 125: comparativa",
    );
    for (const name of [
      "Aceleración",
      "En carretera",
      "¿Llegas al suelo?",
      "Ficha técnica",
    ])
      expect(screen.getByRole("heading", { name })).toBeInTheDocument();
    const links = screen
      .getAllByRole("link")
      .map((link) => link.getAttribute("href"))
      .filter((href) => href?.startsWith("#"));
    expect(links).toEqual(["#aceleracion", "#carretera", "#altura", "#ficha"]);
    for (const href of links)
      expect(document.querySelector(href!)).toBeInTheDocument();
  });

  it("says in the trail which motos are compared", () => {
    renderWithUi(
      <CompareView motos={compareMotos.slice(0, 2)} loadMotos={loadMotos} />,
    );
    const trail = screen.getByRole("navigation", { name: "Miga de pan" });
    expect(trail).toHaveTextContent("Sérac R 125 vs Volta Norte City 125");
    expect(trail).not.toHaveTextContent("Motos");
  });

  it("keeps every section without any data", () => {
    const blank = { ...compareMotos[3]!, specs: {}, test: undefined };
    renderWithUi(<CompareView motos={[blank]} loadMotos={loadMotos} />);
    for (const name of [
      "Aceleración",
      "En carretera",
      "¿Llegas al suelo?",
      "Ficha técnica",
    ])
      expect(screen.getByRole("heading", { name })).toBeInTheDocument();
    expect(
      screen.getByText("No tenemos esta aceleración medida."),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Dar la salida" }),
    ).toBeDisabled();
    expect(screen.getByText("Sin medidas")).toBeInTheDocument();
    expect(screen.queryByRole("slider")).toBeNull();
  });

  it("opens and closes the picker from the start page", async () => {
    renderWithUi(<CompareView motos={[]} loadMotos={loadMotos} />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Comparador",
    );
    await userEvent.click(screen.getByRole("button", { name: "Elegir moto" }));
    expect(
      screen.getByRole("dialog", { name: "Añadir moto al comparador" }),
    ).toBeInTheDocument();
    await userEvent.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).toBeNull();
  });
});
