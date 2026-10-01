import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { Table } from "../../../../generic/atoms/data/Table/Table.js";
import { TableBody } from "../../../../generic/atoms/data/TableBody/TableBody.js";
import { SpecKeyValueRow } from "./SpecKeyValueRow.js";

describe("SpecKeyValueRow", () => {
  it("renders label and value", () => {
    renderWithUi(
      <Table>
        <TableBody>
          <SpecKeyValueRow label="Ancho" value="700 mm" index={0} />
        </TableBody>
      </Table>,
    );
    expect(screen.getByText("Ancho")).toBeInTheDocument();
    expect(screen.getByText("700 mm")).toBeInTheDocument();
  });

  it("shows no-data message for empty value", () => {
    renderWithUi(
      <Table>
        <TableBody>
          <SpecKeyValueRow label="Alto" value="" index={1} />
        </TableBody>
      </Table>,
    );
    expect(screen.getByText("Sin datos")).toBeInTheDocument();
  });
});
