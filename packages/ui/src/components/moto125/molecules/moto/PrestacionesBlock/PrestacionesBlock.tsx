import { Show } from "../../../../shared/atoms/layout/Show/Show.js";
import { Text } from "../../../../shared/atoms/typography/Text/Text.js";
import { Table } from "../../../../shared/atoms/data/Table/Table.js";
import { TableBody } from "../../../../shared/atoms/data/TableBody/TableBody.js";
import { Grid } from "../../../../shared/molecules/layout/Grid/Grid.js";
import { Section } from "../../../../shared/molecules/content/Section/Section.js";
import { SpecKeyValueRow } from "../../../atoms/specs/SpecKeyValueRow/SpecKeyValueRow.js";
import { PrestacionesMetricCard } from "../../../atoms/specs/PrestacionesMetricCard/PrestacionesMetricCard.js";
import { ARTICLE_SECTION_IDS } from "../../../../../moto125/articleSections.constants.js";
import type { PrestacionesBlockProps } from "./PrestacionesBlock.type.js";

/** Bench-test metrics from moto125 telemetry, shown as cards (mobile) or table (desktop). */
export function PrestacionesBlock({
  prestaciones,
  labels,
}: PrestacionesBlockProps) {
  const metricLabels = labels.labels as Record<string, string>;
  const rows = Object.entries(prestaciones)
    .filter(([, v]) => v != null && String(v).trim() !== "")
    .map(([key, v]) => ({
      key,
      label: metricLabels[key] ?? key,
      value: String(v),
    }));

  return rows.length ? (
    <Section
      id={ARTICLE_SECTION_IDS.prestaciones}
      data-article-section={labels.title}
      scrollMargin="dock"
      title={labels.title}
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
          {rows.map((r) => (
            <PrestacionesMetricCard
              key={r.key}
              label={r.label}
              value={r.value}
            />
          ))}
        </Grid>
      </Show>

      <Show from="md" py="md">
        <Table stickyScroll>
          <TableBody>
            {rows.map((r, i) => (
              <SpecKeyValueRow
                key={r.key}
                label={r.label}
                value={r.value}
                index={i}
                noData={labels.noData}
              />
            ))}
          </TableBody>
        </Table>
      </Show>
    </Section>
  ) : null;
}
