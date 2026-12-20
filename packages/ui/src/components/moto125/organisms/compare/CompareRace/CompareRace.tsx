"use client";

import * as React from "react";
import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";
import {
  raceCurve,
  type CompareRaceKey,
} from "../../../../../utils/compare/race.js";
import { Button } from "../../../../shared/atoms/actions/Button/Button.js";
import { Box } from "../../../../shared/atoms/layout/Box/Box.js";
import { Stack } from "../../../../shared/atoms/layout/Stack/Stack.js";
import { Text } from "../../../../shared/atoms/typography/Text/Text.js";
import { Section } from "../../../../shared/molecules/content/Section/Section.js";
import { SectionHeading } from "../../../../shared/molecules/content/SectionHeading/SectionHeading.js";
import { FilterChip } from "../../../../shared/molecules/forms/FilterChip/FilterChip.js";
import { CompareLane } from "../../../molecules/compare/CompareLane/CompareLane.js";
import { useRaceClock } from "./CompareRace.hooks.js";
import type { CompareRaceProps } from "./CompareRace.type.js";
import {
  dialMax,
  firstRace,
  raceSummary,
  raceTime,
} from "./CompareRace.utils.js";

/**
 * Races with our measured times and speeds. At rest, as they stand when the
 * winner arrives; running, with the order of each moment.
 */
export function CompareRace({ id, motos, races }: CompareRaceProps) {
  const m = useUiMessages().compare;
  const [chosen, setChosen] = React.useState<CompareRaceKey>(() =>
    firstRace(races),
  );
  const result = races.find(({ race }) => race.key === chosen) ?? races[0]!;
  const { race } = result;
  const { time, running, start, stop } = useRaceClock(result.finish ?? 0);
  const curves = React.useMemo(
    () => motos.map((moto) => raceCurve(moto.test, race)),
    [motos, race],
  );

  const moments = curves.map((curve) => curve?.(time));
  const lead = Math.max(0, ...moments.map((moment) => moment?.progress ?? 0));
  const maxSpeed = dialMax(motos);

  return (
    <Section id={id} scrollMargin="dock">
      <SectionHeading
        action={
          <Stack direction="row" align="center" gap="md">
            <Text component="span" variant="figure" role="timer">
              {result.finish ? raceTime(time) : m.notMeasured}
            </Text>
            <Button variant="action" disabled={!result.finish} onClick={start}>
              {m.race.start}
            </Button>
          </Stack>
        }
      >
        {m.race.title}
      </SectionHeading>
      <Text component="p" variant="muted" mb="md">
        {raceSummary(motos, result, m.race)}
      </Text>
      {races.length > 1 ? (
        <Stack
          direction="row"
          wrap
          gap="sm"
          mb="md"
          role="group"
          aria-label={m.race.options}
        >
          {races.map(({ race: { key } }) => (
            <FilterChip
              key={key}
              selected={key === race.key}
              onClick={() => {
                stop();
                setChosen(key);
              }}
            >
              {m.race[key]}
            </FilterChip>
          ))}
        </Stack>
      ) : null}
      <Box p="md" border="default" rounded="md" bg="surface">
        {motos.map((moto, i) => (
          <CompareLane
            key={moto.id}
            moto={moto}
            race={race}
            moment={moments[i]}
            running={running}
            gap={moments[i] && lead - moments[i].progress}
            winner={
              running
                ? lead > 0 && moments[i]?.progress === lead
                : result.winners.includes(i)
            }
            maxSpeed={maxSpeed}
            labels={m}
          />
        ))}
      </Box>
    </Section>
  );
}
