import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { Table } from "../../../../generic/atoms/data/Table/Table.js";
import { TableBody } from "../../../../generic/atoms/data/TableBody/TableBody.js";
import { ProsConsTableRow } from "./ProsConsTableRow.js";

describe("ProsConsTableRow", () => {
  it("renders pro and con cells", () => {
    renderWithUi(
      <Table>
        <TableBody>
          <ProsConsTableRow pro="Buen motor" con="Peso alto" index={0} />
        </TableBody>
      </Table>,
    );
    expect(screen.getByText("Buen motor")).toBeInTheDocument();
    expect(screen.getByText("Peso alto")).toBeInTheDocument();
  });
});
