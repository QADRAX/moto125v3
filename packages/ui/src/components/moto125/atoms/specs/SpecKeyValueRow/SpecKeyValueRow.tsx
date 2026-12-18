import { TableRow } from "../../../../shared/atoms/data/TableRow/TableRow.js";
import { TableCell } from "../../../../shared/atoms/data/TableCell/TableCell.js";
import type { SpecKeyValueRowProps } from "./SpecKeyValueRow.type.js";

/** Zebra key/value row for spec and prestaciones tables. */
export function SpecKeyValueRow({
  label,
  value,
  index,
  noData = "Sin datos",
}: SpecKeyValueRowProps) {
  const trimmed = value != null ? String(value).trim() : "";
  const display = trimmed !== "" ? trimmed : noData;
  const variant = index % 2 === 0 ? "odd" : "even";

  return (
    <TableRow variant={variant}>
      <TableCell variant="header" align="left">
        {label}
      </TableCell>
      <TableCell variant="body" align="left">
        {display}
      </TableCell>
    </TableRow>
  );
}
