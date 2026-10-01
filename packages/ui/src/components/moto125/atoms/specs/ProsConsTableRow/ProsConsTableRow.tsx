import { TableRow } from "../../../../generic/atoms/data/TableRow/TableRow.js";
import { TableCell } from "../../../../generic/atoms/data/TableCell/TableCell.js";
import type { ProsConsTableRowProps } from "./ProsConsTableRow.type.js";

export function ProsConsTableRow({ pro, con, index }: ProsConsTableRowProps) {
  return (
    <TableRow>
      <TableCell verticalAlign="top">{pro ?? ""}</TableCell>
      <TableCell verticalAlign="top">{con ?? ""}</TableCell>
    </TableRow>
  );
}
