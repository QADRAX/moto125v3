"use client";

import { useUi } from "../../../../../contexts/UiProvider/UiProvider.js";
import { Anchor } from "../../../../shared/atoms/actions/Anchor/Anchor.js";
import { ChevronRightIcon } from "../../../../shared/atoms/icons/ChevronRightIcon.js";
import { Stack } from "../../../../shared/atoms/layout/Stack/Stack.js";
import { Section } from "../../../../shared/molecules/content/Section/Section.js";
import { SectionIntro } from "../../../../shared/molecules/content/SectionIntro/SectionIntro.js";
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
        action={
          more ? (
            <Anchor
              component={Link}
              href={more.href}
              typography="label"
              tone="primary"
              underline="hover"
              shrink={0}
            >
              <Stack component="span" direction="row" align="center" gap="xs">
                {more.label}
                <ChevronRightIcon size={16} />
              </Stack>
            </Anchor>
          ) : undefined
        }
      />
      {children}
    </Section>
  );
}
