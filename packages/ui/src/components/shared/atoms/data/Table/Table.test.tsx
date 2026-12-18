import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Table } from "./Table.js";
import { TableBody } from "../TableBody/TableBody.js";
import { TableRow } from "../TableRow/TableRow.js";
import { TableCell } from "../TableCell/TableCell.js";

describe("Table", () => {
  it("renders key/value rows", () => {
    render(
      <Table>
        <TableBody>
          <TableRow variant="odd">
            <TableCell variant="header">Label</TableCell>
            <TableCell>Value</TableCell>
          </TableRow>
        </TableBody>
      </Table>,
    );
    expect(screen.getByRole("table")).toBeTruthy();
    expect(screen.getByText("Label")).toBeTruthy();
    expect(screen.getByText("Value")).toBeTruthy();
  });
});
