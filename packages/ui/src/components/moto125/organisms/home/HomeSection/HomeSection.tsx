"use client";

import { useUi } from "../../../../../contexts/UiProvider/UiProvider.js";
import { Section } from "../../../../shared/molecules/content/Section/Section.js";
import { SectionIntro } from "../../../../shared/molecules/content/SectionIntro/SectionIntro.js";
import { MoreLink } from "../../../../shared/molecules/navigation/MoreLink/MoreLink.js";
import type { HomeSectionProps } from "./HomeSection.type.js";

/** Block of the home page: its intro, then its content, with room to breathe. */
export function HomeSection({
  title,
  kicker,
  description,
  more,
  children,
}: HomeSectionProps) {
  const { Link } = useUi();
  return (
    <Section aria-label={title} mt="none" pt="xl" pb="lg">
      <SectionIntro
        title={title}
        kicker={kicker}
        description={description}
        action={more ? <MoreLink {...more} Link={Link} /> : undefined}
      />
      {children}
    </Section>
  );
}
