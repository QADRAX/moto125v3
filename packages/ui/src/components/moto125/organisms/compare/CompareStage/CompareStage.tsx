"use client";

import {
  useUi,
  useUiMessages,
} from "../../../../../contexts/UiProvider/UiProvider.js";
import { compareWins } from "../../../../../utils/compare/rank.js";
import {
  COMPARE_MAX_MOTOS,
  compareHref,
} from "../../../../../utils/compare/url.js";
import { Button } from "../../../../shared/atoms/actions/Button/Button.js";
import { ChoiceTile } from "../../../../shared/atoms/actions/ChoiceTile/ChoiceTile.js";
import { SpecIcon } from "../../../../shared/atoms/icons/SpecIcon.js";
import { Stack } from "../../../../shared/atoms/layout/Stack/Stack.js";
import { Section } from "../../../../shared/molecules/content/Section/Section.js";
import { SectionHeading } from "../../../../shared/molecules/content/SectionHeading/SectionHeading.js";
import { Grid } from "../../../../shared/molecules/layout/Grid/Grid.js";
import { CompareSlot } from "../../../molecules/compare/CompareSlot/CompareSlot.js";
import { useCopyAddress } from "./CompareStage.hooks.js";
import type { CompareStageProps } from "./CompareStage.type.js";

/** The chosen motos, side by side. */
export function CompareStage({ motos, onAdd }: CompareStageProps) {
  const { Link } = useUi();
  const m = useUiMessages().compare;
  const { state, copy } = useCopyAddress();
  const wins = compareWins(motos);
  const canAdd = motos.length < COMPARE_MAX_MOTOS;
  const shareLabel = { idle: m.share, copied: m.shared, error: m.shareError };

  return (
    <Section mt="none">
      <SectionHeading
        action={
          <Button variant="text" size="small" onClick={copy}>
            <Stack
              component="span"
              direction="row"
              align="center"
              gap="xs"
              aria-live="polite"
            >
              <SpecIcon name="share" size={18} />
              {shareLabel[state]}
            </Stack>
          </Button>
        }
      >
        {m.stage}
      </SectionHeading>
      <Grid
        columns={2}
        columnsMd={motos.length > 2 ? 4 : 3}
        gap="md"
        // With two, the second row of a phone is only the empty place.
        equalRows={motos.length > 2}
      >
        {motos.map((moto, i) => (
          <CompareSlot
            key={moto.id}
            moto={moto}
            wins={wins[i]!}
            removeHref={compareHref(
              motos.filter((other) => other !== moto).map((other) => other.id),
            )}
            labels={m}
            Link={Link}
          />
        ))}
        {canAdd ? (
          <ChoiceTile
            variant="add"
            wide={motos.length % 2 === 0}
            onClick={onAdd}
          >
            <SpecIcon name="add" />
            {m.add}
          </ChoiceTile>
        ) : null}
      </Grid>
    </Section>
  );
}
