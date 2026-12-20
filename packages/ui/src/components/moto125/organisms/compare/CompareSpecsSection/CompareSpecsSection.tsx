"use client";

import {
  useUi,
  useUiMessages,
} from "../../../../../contexts/UiProvider/UiProvider.js";
import { Section } from "../../../../shared/molecules/content/Section/Section.js";
import { SectionHeading } from "../../../../shared/molecules/content/SectionHeading/SectionHeading.js";
import { CompareSpecTable } from "../../../molecules/compare/CompareSpecTable/CompareSpecTable.js";
import type { CompareSpecsSectionProps } from "./CompareSpecsSection.type.js";

/** Full spec sheets side by side. */
export function CompareSpecsSection({ id, motos }: CompareSpecsSectionProps) {
  const { Link } = useUi();
  const m = useUiMessages().compare;

  return (
    <Section id={id} scrollMargin="dock">
      <SectionHeading>{m.specs.title}</SectionHeading>
      <CompareSpecTable
        motos={motos}
        labels={m.specs}
        noPriceLabel={m.noPrice}
        Link={Link}
      />
    </Section>
  );
}
