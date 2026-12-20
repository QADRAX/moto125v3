"use client";

import * as React from "react";
import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";
import { fitDrawingWidth } from "../../../../../utils/compare/fit.js";
import { Slider } from "../../../../shared/atoms/forms/Slider/Slider.js";
import { Box } from "../../../../shared/atoms/layout/Box/Box.js";
import { ColumnSet } from "../../../../shared/atoms/layout/ColumnSet/ColumnSet.js";
import { Stack } from "../../../../shared/atoms/layout/Stack/Stack.js";
import { Text } from "../../../../shared/atoms/typography/Text/Text.js";
import { Section } from "../../../../shared/molecules/content/Section/Section.js";
import { SectionHeading } from "../../../../shared/molecules/content/SectionHeading/SectionHeading.js";
import { CompareFitFigure } from "../../../molecules/compare/CompareFitFigure/CompareFitFigure.js";
import { RIDER_HEIGHT } from "./CompareFitSection.constants.js";
import type { CompareFitSectionProps } from "./CompareFitSection.type.js";

/** Pick your height and see every moto at your scale. */
export function CompareFitSection({ id, motos }: CompareFitSectionProps) {
  const m = useUiMessages().compare;
  const labelId = React.useId();
  const [riderHeight, setRiderHeight] = React.useState(RIDER_HEIGHT.initial);
  const drawingWidth = fitDrawingWidth(motos);
  const heightText = `${(riderHeight / 100).toFixed(2).replace(".", ",")} m`;

  const measured = motos.some((moto) => moto.specs.seatHeight);

  return (
    <Section id={id} scrollMargin="dock">
      <SectionHeading>{m.fit.title}</SectionHeading>
      <Box p="md" border="default" rounded="md" bg="surface">
        {measured ? (
          <Stack direction="row" wrap align="center" gap="md" pb="md">
            <Text component="span" id={labelId}>
              {m.fit.height}
            </Text>
            <Text component="span" variant="figure">
              {heightText}
            </Text>
            <Slider
              aria-labelledby={labelId}
              min={RIDER_HEIGHT.min}
              max={RIDER_HEIGHT.max}
              value={riderHeight}
              valueText={heightText}
              onValueChange={setRiderHeight}
            />
          </Stack>
        ) : null}
        <ColumnSet variant="figures" columns={motos.length}>
          {motos.map((moto) => (
            <CompareFitFigure
              key={moto.id}
              moto={moto}
              riderHeight={riderHeight}
              drawingWidth={drawingWidth}
              labels={m.fit}
            />
          ))}
        </ColumnSet>
      </Box>
      {measured ? (
        <Text component="p" variant="caption" mt="sm" mb="none">
          {m.fit.disclaimer}
        </Text>
      ) : null}
    </Section>
  );
}
