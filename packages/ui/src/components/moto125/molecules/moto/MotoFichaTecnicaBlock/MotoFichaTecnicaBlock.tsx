import { Stack } from "../../../../shared/atoms/layout/Stack/Stack.js";
import { Text } from "../../../../shared/atoms/typography/Text/Text.js";
import { Section } from "../../../../shared/molecules/content/Section/Section.js";
import { SectionHeading } from "../../../../shared/molecules/content/SectionHeading/SectionHeading.js";
import { Grid } from "../../../../shared/molecules/layout/Grid/Grid.js";
import { SpecTableSection } from "../SpecTableSection/SpecTableSection.js";
import type { MotoFichaTecnicaBlockProps } from "./MotoFichaTecnicaBlock.type.js";
import {
  chassisRows,
  combustionRows,
  dimensionRows,
  electricRows,
  isFichaEmpty,
  wheelRows,
  withData,
} from "./MotoFichaTecnicaBlock.utils.js";

/** Ficha técnica in two columns of short tables; unknown values are left out. */
export function MotoFichaTecnicaBlock({
  ficha,
  labels,
  id,
}: MotoFichaTecnicaBlockProps) {
  const { title, empty, sections, noData } = labels;

  return (
    <Section id={id} mt="xl" scrollMargin="dock">
      <SectionHeading>{title}</SectionHeading>
      {!ficha || isFichaEmpty(ficha) ? (
        <Text component="p" variant="muted" mb="none">
          {empty}
        </Text>
      ) : (
        <Grid columns={1} columnsMd={2} gap="lg">
          <Stack gap="lg" minWidthZero>
            <SpecTableSection
              title={sections.combustion}
              rows={
                ficha.combustionEngine
                  ? withData(
                      combustionRows(ficha.combustionEngine, noData),
                      noData,
                    )
                  : []
              }
              noData={noData}
            />
            <SpecTableSection
              title={sections.electric}
              rows={
                ficha.electricEngine
                  ? withData(electricRows(ficha.electricEngine, noData), noData)
                  : []
              }
              noData={noData}
            />
            <SpecTableSection
              title={sections.wheels}
              rows={withData(wheelRows(ficha), noData)}
              noData={noData}
            />
          </Stack>
          <Stack gap="lg" minWidthZero>
            <SpecTableSection
              title={sections.dimensions}
              rows={withData(dimensionRows(ficha, noData), noData)}
              noData={noData}
            />
            <SpecTableSection
              title={sections.chassis}
              rows={withData(chassisRows(ficha, noData), noData)}
              noData={noData}
            />
          </Stack>
        </Grid>
      )}
    </Section>
  );
}
