"use client";
import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";

import { Show } from "../../../../generic/atoms/layout/Show/Show.js";
import { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import { Table } from "../../../../generic/atoms/data/Table/Table.js";
import { TableBody } from "../../../../generic/atoms/data/TableBody/TableBody.js";
import { Grid } from "../../../../generic/molecules/layout/Grid/Grid.js";
import { Section } from "../../../../generic/molecules/content/Section/Section.js";
import { SpecKeyValueRow } from "../../../atoms/specs/SpecKeyValueRow/SpecKeyValueRow.js";
import { PrestacionesMetricCard } from "../../../atoms/specs/PrestacionesMetricCard/PrestacionesMetricCard.js";
import { ARTICLE_SECTION_IDS } from "../../../../../moto125/articleSections.constants.js";
import type { PrestacionesBlockProps } from "./PrestacionesBlock.type.js";

/** Bench-test metrics from moto125 telemetry, shown as cards (mobile) or table (desktop). */
export function PrestacionesBlock({ prestaciones }: PrestacionesBlockProps) {
  const m = useUiMessages();
  const rows = Object.entries(prestaciones).filter(
    ([, v]) => v != null && String(v).trim() !== "",
  );
  if (!rows.length) return null;

  const labelFor = (k: string) =>
    (m.prestaciones.labels as Record<string, string>)[k] ?? k;

  return (
    <Section
      id={ARTICLE_SECTION_IDS.prestaciones}
      data-article-section={m.prestaciones.title}
      scrollMargin
      title={m.prestaciones.title}
      mt="lg"
    >
      <Text variant="caption" my="sm" italic tone="muted">
        Los datos de esta prueba han sido medidos en{" "}
        <Text
          component="strong"
          variant="body"
          tone="heading"
          mb="none"
          weight="semibold"
        >
          moto125.cc
        </Text>{" "}
        con nuestro propio equipo de telemetría y no proceden de terceros.
      </Text>

      <Show until="md" py="md">
        <Grid min="md" gap="sm">
          {rows.map(([k, v]) => (
            <PrestacionesMetricCard
              key={k}
              label={labelFor(k)}
              value={String(v)}
            />
          ))}
        </Grid>
      </Show>

      <Show from="md" py="md">
        <Table stickyScroll>
          <TableBody>
            {rows.map(([k, v], i) => (
              <SpecKeyValueRow
                key={k}
                label={labelFor(k)}
                value={String(v)}
                index={i}
                noData={m.common.noData}
              />
            ))}
          </TableBody>
        </Table>
      </Show>
    </Section>
  );
}
