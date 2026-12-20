import { describe, expect, it } from "vitest";
import { compareMotos } from "@moto125/ui-fixtures/compareMotos";
import { renderWithUi, screen, within } from "@/__test__/renderWithUi.js";
import { NoopLink } from "@/__stories__/NoopLink";
import { esMessages } from "@/messages/es.js";
import { CompareSpecTable } from "./CompareSpecTable.js";
import { buildCompareSpecGroups } from "./CompareSpecTable.utils.js";

const labels = esMessages.compare.specs;
const base = { labels, noPriceLabel: "Sin precio", Link: NoopLink };
const [sport, , electric] = compareMotos;

describe("CompareSpecTable", () => {
  it("has a column per moto and a row per figure", () => {
    renderWithUi(<CompareSpecTable {...base} motos={[sport!, electric!]} />);
    const table = screen.getByRole("table", { name: "Ficha técnica" });
    expect(within(table).getAllByRole("columnheader")).toHaveLength(3);
    const power = within(table).getByRole("row", { name: /^Potencia/ });
    const cells = within(power).getAllByRole("cell");
    expect(cells[0]).toHaveTextContent(/15 CV.*rpm/);
    expect(cells[1]).toHaveTextContent("9,5 CV7 kW");
    expect(
      within(table)
        .getAllByRole("link", { name: "Leer la prueba" })
        .map((link) => link.getAttribute("href")),
    ).toEqual(["/prueba-serac-r125", "/prueba-ampere-e-go"]);
  });
});

describe("buildCompareSpecGroups", () => {
  const cell = (key: string, column: number) =>
    buildCompareSpecGroups([sport!, electric!], labels)
      .flatMap((group) => group.rows)
      .find((row) => row.key === key)?.cells[column];

  it("tells missing data from parts a moto does not have", () => {
    expect(cell("tank", 1)?.text).toBe("No lleva");
    expect(cell("battery", 0)?.text).toBe("No lleva");
    expect(cell("rearBrake", 1)?.text).toBe("Sin dato");
  });

  it("highlights power but never a size", () => {
    expect(cell("power", 0)?.best).toBe(true);
    expect(cell("seatHeight", 1)?.best).toBe(false);
  });

  it("keeps every row, also without any data", () => {
    const keys = (motos: Parameters<typeof buildCompareSpecGroups>[0]) =>
      buildCompareSpecGroups(motos, labels).flatMap((group) =>
        group.rows.map((row) => row.key),
      );
    const blank = { ...sport!, specs: {} };
    expect(keys([blank, blank])).toEqual(keys([sport!, electric!]));
    expect(keys([blank])).toHaveLength(15);
  });

  it("shows electric torque without comparing it", () => {
    const moto = { ...electric!, specs: { electricTorque: 136 } };
    const row = buildCompareSpecGroups([sport!, moto], labels)[0]!.rows[1]!;
    expect(row.cells[1]).toMatchObject({
      text: "136 N·m",
      detail: "no comparable",
      best: false,
    });
  });
});
