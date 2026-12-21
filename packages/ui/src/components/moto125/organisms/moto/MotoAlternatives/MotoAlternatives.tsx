"use client";

import { motoTestStamp } from "../../../../../moto125/utils/cardLinks.js";

import * as React from "react";
import {
  useUi,
  useCatalogLinks,
  useUiMessages,
} from "../../../../../contexts/UiProvider/UiProvider.js";
import { Button } from "../../../../shared/atoms/actions/Button/Button.js";
import { Stack } from "../../../../shared/atoms/layout/Stack/Stack.js";
import { Text } from "../../../../shared/atoms/typography/Text/Text.js";
import { Section } from "../../../../shared/molecules/content/Section/Section.js";
import { SectionHeading } from "../../../../shared/molecules/content/SectionHeading/SectionHeading.js";
import { FilterChip } from "../../../../shared/molecules/forms/FilterChip/FilterChip.js";
import { Grid } from "../../../../shared/molecules/layout/Grid/Grid.js";
import { MotoMediaGridItem } from "../../../molecules/media/MotoMediaGridItem/MotoMediaGridItem.js";
import type { MotoAlternativesProps } from "./MotoAlternatives.type.js";

/** Other motos to consider: one grid, chips to choose the criterion. */
export function MotoAlternatives({
  id,
  groups,
  hrefQuery,
}: MotoAlternativesProps) {
  const m = useUiMessages();
  const { tests } = useCatalogLinks();
  const { Link } = useUi();
  const [selectedId, setSelectedId] = React.useState(groups[0]?.id);
  const available = groups.filter((group) => group.motos.length > 0);
  const current =
    available.find((group) => group.id === selectedId) ?? available[0];

  return current ? (
    <Section id={id} scrollMargin="dock">
      <SectionHeading
        action={
          current.allHref ? (
            <Button
              component={Link}
              href={current.allHref}
              variant="text"
              size="small"
            >
              {m.catalog.viewAllFiltered}
            </Button>
          ) : undefined
        }
      >
        {m.motos.alternatives}
      </SectionHeading>
      {available.length > 1 ? (
        <Stack
          direction="row"
          gap="sm"
          wrap
          mb="md"
          role="group"
          aria-label={m.motos.alternativesAria}
        >
          {available.map((group) => (
            <FilterChip
              key={group.id}
              selected={group === current}
              onClick={() => setSelectedId(group.id)}
            >
              {group.label}
            </FilterChip>
          ))}
        </Stack>
      ) : (
        <Text component="p" variant="muted" mb="md">
          {current.label}
        </Text>
      )}
      <Grid columns={2} columnsMd={3} columnsLg={4} gap="md">
        {current.motos.map((moto) => (
          <MotoMediaGridItem
            key={moto.documentId}
            moto={moto}
            hrefQuery={hrefQuery}
            stamp={motoTestStamp(
              moto,
              [moto.company?.name, moto.modelName].filter(Boolean).join(" "),
              tests,
              m.catalog.cardLinks,
            )}
          />
        ))}
      </Grid>
    </Section>
  ) : null;
}
