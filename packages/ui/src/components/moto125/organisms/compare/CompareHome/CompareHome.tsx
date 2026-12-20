"use client";

import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";
import { Button } from "../../../../shared/atoms/actions/Button/Button.js";
import { PageBand } from "../../../../shared/atoms/layout/PageBand/PageBand.js";
import { Stack } from "../../../../shared/atoms/layout/Stack/Stack.js";
import { ShowcaseRow } from "../../../../shared/atoms/media/ShowcaseRow/ShowcaseRow.js";
import { Heading } from "../../../../shared/atoms/typography/Heading/Heading.js";
import { Text } from "../../../../shared/atoms/typography/Text/Text.js";
import { NO_MOTOS } from "./CompareHome.constants.js";
import { useShowcase } from "./CompareHome.hooks.js";
import type { CompareHomeProps } from "./CompareHome.type.js";

/** Opening band of the comparator: what it does, and motos to try. */
export function CompareHome({
  showcase = NO_MOTOS,
  onChoose,
}: CompareHomeProps) {
  const m = useUiMessages().compare.home;
  const { columns, hold } = useShowcase(showcase);

  return (
    <PageBand>
      <Stack direction="row" wrap align="center" justify="between" gap="md">
        <Stack gap="sm">
          <Heading level={2} appearance="band">
            {m.title}
          </Heading>
          <Text component="p" leading="relaxed" mb="none">
            {m.intro}
          </Text>
        </Stack>
        <Button
          variant="action"
          size="large"
          aria-haspopup="dialog"
          onClick={() => onChoose()}
        >
          {m.choose}
        </Button>
      </Stack>
      {columns.length ? (
        <ShowcaseRow columns={columns} mark={m.versus} onHoverChange={hold} />
      ) : null}
    </PageBand>
  );
}
