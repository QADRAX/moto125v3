"use client";

import { useUiMessages } from "../../../../contexts/UiProvider/UiProvider.js";
import { TableRow } from "../../../generic/atoms/data/TableRow/TableRow.js";
import { TableCell } from "../../../generic/atoms/data/TableCell/TableCell.js";
import type { SpecKeyValueRowProps } from "./SpecKeyValueRow.type.js";

/** Zebra key/value row for spec and prestaciones tables. */
export function SpecKeyValueRow({ label, value, index }: SpecKeyValueRowProps) {
  const m = useUiMessages();
  const noData = m.common?.noData ?? "Sin datos";
  const trimmed = value != null ? String(value).trim() : "";
  const display = trimmed !== "" ? trimmed : noData;
  const variant = index % 2 === 0 ? "odd" : "even";

  return (
    <TableRow variant={variant}>
      <TableCell variant="header">{label}</TableCell>
      <TableCell variant="body">{display}</TableCell>
    </TableRow>
  );
}
