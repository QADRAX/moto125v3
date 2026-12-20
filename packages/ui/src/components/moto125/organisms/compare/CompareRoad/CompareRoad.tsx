"use client";

import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";
import { Text } from "../../../../shared/atoms/typography/Text/Text.js";
import { Section } from "../../../../shared/molecules/content/Section/Section.js";
import { SectionHeading } from "../../../../shared/molecules/content/SectionHeading/SectionHeading.js";
import { Grid } from "../../../../shared/molecules/layout/Grid/Grid.js";
import { CompareMeasure } from "../../../molecules/compare/CompareMeasure/CompareMeasure.js";
import type { CompareRoadProps } from "./CompareRoad.type.js";
import { buildRoadMeasures } from "./CompareRoad.utils.js";

/** What we measured on the road, figure by figure. */
export function CompareRoad({ id, motos }: CompareRoadProps) {
  const m = useUiMessages().compare;
  const measures = buildRoadMeasures(motos, m);

  return (
    <Section id={id} scrollMargin="dock">
      <SectionHeading>{m.road.title}</SectionHeading>
      <Text component="p" variant="muted" mb="md">
        {m.road.intro}
      </Text>
      <Grid columns={1} columnsMd={2} gap="md">
        {measures.map(({ key, ...measure }) => (
          <CompareMeasure key={key} {...measure} />
        ))}
      </Grid>
    </Section>
  );
}
