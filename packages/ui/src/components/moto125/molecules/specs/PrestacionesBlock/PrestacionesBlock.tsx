"use client";
import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";

import { Show } from "../../../../generic/atoms/layout/Show/Show.js";
import { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import { Table } from "../../../../generic/atoms/data/Table/Table.js";
import { TableBody } from "../../../../generic/atoms/data/TableBody/TableBody.js";
import { AutoFillGrid } from "../../../../generic/molecules/layout/AutoFillGrid/AutoFillGrid.js";
import { Section } from "../../../../generic/molecules/content/Section/Section.js";
import { SpecKeyValueRow } from "../../../atoms/SpecKeyValueRow/SpecKeyValueRow.js";
import { PrestacionesMetricCard } from "../../../atoms/PrestacionesMetricCard/PrestacionesMetricCard.js";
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
    <Section title={m.prestaciones.title} mt="lg">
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
        <AutoFillGrid min="md" gap="sm">
          {rows.map(([k, v]) => (
            <PrestacionesMetricCard
              key={k}
              label={labelFor(k)}
              value={String(v)}
            />
          ))}
        </AutoFillGrid>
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
              />
            ))}
          </TableBody>
        </Table>
      </Show>
    </Section>
  );
}
