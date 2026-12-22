import { Box } from "../../../../shared/atoms/layout/Box/Box.js";
import { Table } from "../../../../shared/atoms/data/Table/Table.js";
import { TableHead } from "../../../../shared/atoms/data/TableHead/TableHead.js";
import { TableBody } from "../../../../shared/atoms/data/TableBody/TableBody.js";
import { TableRow } from "../../../../shared/atoms/data/TableRow/TableRow.js";
import { TableCell } from "../../../../shared/atoms/data/TableCell/TableCell.js";
import { Section } from "../../../../shared/molecules/content/Section/Section.js";
import { ProsConsHeading } from "../../../atoms/specs/ProsConsHeading/ProsConsHeading.js";
import { ProsConsTableRow } from "../../../atoms/specs/ProsConsTableRow/ProsConsTableRow.js";
import { ARTICLE_SECTION_IDS } from "../../../../../moto125/articleSections.constants.js";
import type { FortalezasDebilidadesBlockProps } from "./FortalezasDebilidadesBlock.type.js";

/** Pros and cons table for review articles; nothing when both lists are empty. */
export function FortalezasDebilidadesBlock({
  fortalezas,
  debilidades,
  title,
  labels,
}: FortalezasDebilidadesBlockProps) {
  const sectionTitle = title ?? labels.title;
  const pros = (fortalezas ?? []).filter((f) => f && f.value?.trim());
  const cons = (debilidades ?? []).filter((d) => d && d.value?.trim());
  const maxRows = Math.max(pros.length, cons.length);

  return maxRows > 0 ? (
    <Section
      id={ARTICLE_SECTION_IDS.prosCons}
      data-article-section={sectionTitle}
      scrollMargin="dock"
      title={sectionTitle}
      mt="lg"
    >
      <Box mx="auto" maxWidth="md" overflow="xAuto">
        <Table>
          <TableHead>
            <TableRow variant="header">
              <TableCell variant="header" align="left">
                <ProsConsHeading kind="pro" label={labels.pros} />
              </TableCell>
              <TableCell variant="header" align="left">
                <ProsConsHeading kind="con" label={labels.cons} />
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {Array.from({ length: maxRows }).map((_, i) => (
              <ProsConsTableRow
                key={i}
                pro={pros[i]?.value}
                con={cons[i]?.value}
                index={i}
              />
            ))}
          </TableBody>
        </Table>
      </Box>
    </Section>
  ) : null;
}
