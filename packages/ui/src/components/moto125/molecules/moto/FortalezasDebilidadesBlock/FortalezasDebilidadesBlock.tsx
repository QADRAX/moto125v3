"use client";
import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";

import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Stack } from "../../../../generic/atoms/layout/Stack/Stack.js";
import { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import { Table } from "../../../../generic/atoms/data/Table/Table.js";
import { TableHead } from "../../../../generic/atoms/data/TableHead/TableHead.js";
import { TableBody } from "../../../../generic/atoms/data/TableBody/TableBody.js";
import { TableRow } from "../../../../generic/atoms/data/TableRow/TableRow.js";
import { TableCell } from "../../../../generic/atoms/data/TableCell/TableCell.js";
import { Section } from "../../../../generic/molecules/content/Section/Section.js";
import { ProsConsTableRow } from "../../../atoms/specs/ProsConsTableRow/ProsConsTableRow.js";
import { ARTICLE_SECTION_IDS } from "../../../../../moto125/articleSections.constants.js";
import type { FortalezasDebilidadesBlockProps } from "./FortalezasDebilidadesBlock.type.js";

/** Pros and cons table for review articles. */
export function FortalezasDebilidadesBlock({
  fortalezas,
  debilidades,
  title,
}: FortalezasDebilidadesBlockProps) {
  const m = useUiMessages();
  const sectionTitle = title ?? m.fortalezas.title;
  const pros = (fortalezas ?? []).filter((f) => f && f.value?.trim());
  const cons = (debilidades ?? []).filter((d) => d && d.value?.trim());
  const maxRows = Math.max(pros.length, cons.length);
  if (maxRows === 0) return null;

  return (
    <Section
      id={ARTICLE_SECTION_IDS.prosCons}
      data-article-section={sectionTitle}
      scrollMargin
      title={sectionTitle}
      mt="lg"
    >
      <Box mx="auto" maxWidth="md" overflow="xAuto">
        <Table>
          <TableHead>
            <TableRow variant="header">
              <TableCell variant="header" align="left">
                <Stack direction="row" align="center" gap="sm">
                  <Stack
                    component="span"
                    direction="row"
                    align="center"
                    justify="center"
                    gap="none"
                    height="2xs"
                    width="2xs"
                    rounded="full"
                    bg="success"
                    aria-hidden
                  >
                    <Text
                      component="span"
                      variant="caption"
                      tone="white"
                      weight="bold"
                    >
                      ✓
                    </Text>
                  </Stack>
                  <Text
                    component="span"
                    variant="body"
                    tone="heading"
                    mb="none"
                    weight="semibold"
                  >
                    {m.fortalezas.pros}
                  </Text>
                </Stack>
              </TableCell>
              <TableCell variant="header" align="left">
                <Stack direction="row" align="center" gap="sm">
                  <Stack
                    component="span"
                    direction="row"
                    align="center"
                    justify="center"
                    gap="none"
                    height="2xs"
                    width="2xs"
                    rounded="full"
                    bg="danger"
                    aria-hidden
                  >
                    <Text
                      component="span"
                      variant="caption"
                      tone="white"
                      weight="bold"
                    >
                      ✕
                    </Text>
                  </Stack>
                  <Text
                    component="span"
                    variant="body"
                    tone="heading"
                    mb="none"
                    weight="semibold"
                  >
                    {m.fortalezas.cons}
                  </Text>
                </Stack>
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
  );
}
