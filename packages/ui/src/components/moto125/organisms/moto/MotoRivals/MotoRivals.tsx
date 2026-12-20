"use client";

import {
  useUi,
  useUiMessages,
} from "../../../../../contexts/UiProvider/UiProvider.js";
import { compareHref } from "../../../../../utils/compare/url.js";
import { Section } from "../../../../shared/molecules/content/Section/Section.js";
import { SectionHeading } from "../../../../shared/molecules/content/SectionHeading/SectionHeading.js";
import { Grid } from "../../../../shared/molecules/layout/Grid/Grid.js";
import { CompareMotoCard } from "../../../molecules/compare/CompareMotoCard/CompareMotoCard.js";
import type { MotoRivalsProps } from "./MotoRivals.type.js";

/** Comparisons of a moto with its closest rivals, one tap away. */
export function MotoRivals({ motoId, rivals }: MotoRivalsProps) {
  const { compare: m } = useUiMessages();
  const { Link } = useUi();

  return rivals.length ? (
    <Section>
      <SectionHeading>{m.compareWith}</SectionHeading>
      <Grid columns={2} columnsMd={4} gap="md">
        {rivals.map((moto) => (
          <CompareMotoCard
            key={moto.id}
            moto={moto}
            href={compareHref([motoId, moto.id])}
            labels={{ noPrice: m.noPrice, tested: m.picker.tested }}
            Link={Link}
          />
        ))}
      </Grid>
    </Section>
  ) : null;
}
