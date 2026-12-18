import { Box } from "../../../../shared/atoms/layout/Box/Box.js";
import { Heading } from "../../../../shared/atoms/typography/Heading/Heading.js";
import { Table } from "../../../../shared/atoms/data/Table/Table.js";
import { TableBody } from "../../../../shared/atoms/data/TableBody/TableBody.js";
import { SpecKeyValueRow } from "../../../atoms/specs/SpecKeyValueRow/SpecKeyValueRow.js";
import type { SpecTableSectionProps } from "./SpecTableSection.type.js";

/** Titled key/value spec table (ficha técnica subsections). Empty rows → nothing. */
export function SpecTableSection({
  title,
  rows,
  noData,
}: SpecTableSectionProps) {
  return rows.length ? (
    <Box>
      <Heading level={3} appearance="subsection" mb="sm">
        {title}
      </Heading>
      <Table>
        <TableBody>
          {rows.map((r, i) => (
            <SpecKeyValueRow
              key={r.label}
              label={r.label}
              value={r.value}
              index={i}
              noData={noData}
            />
          ))}
        </TableBody>
      </Table>
    </Box>
  ) : null;
}
