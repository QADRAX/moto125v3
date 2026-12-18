"use client";

import {
  useUi,
  useUiMessages,
} from "../../../../../contexts/UiProvider/UiProvider.js";
import { catalogHref } from "../../../../../utils/catalog/searchParams.js";
import { Box } from "../../../../shared/atoms/layout/Box/Box.js";
import { Stack } from "../../../../shared/atoms/layout/Stack/Stack.js";
import { Text } from "../../../../shared/atoms/typography/Text/Text.js";
import { FilterChip } from "../../../../shared/molecules/forms/FilterChip/FilterChip.js";
import type { MotoGenerationStripProps } from "./MotoGenerationStrip.type.js";
import {
  generationLabel,
  sortGenerations,
} from "./MotoGenerationStrip.utils.js";

/** Links to the other generations of a model (same modelName + brand). */
export function MotoGenerationStrip({
  current,
  generations,
  hrefQuery,
}: MotoGenerationStripProps) {
  const m = useUiMessages();
  const { Link } = useUi();

  return generations.length ? (
    <Box>
      <Text component="p" variant="caption" mb="sm">
        {m.motos.generations}
      </Text>
      <Stack
        direction="row"
        wrap
        gap="sm"
        role="group"
        aria-label={m.motos.generations}
      >
        {sortGenerations(current, generations).map((moto) => (
          <FilterChip
            key={moto.documentId}
            Link={Link}
            href={catalogHref(`/moto/${moto.moto125Id}`, hrefQuery ?? {})}
            selected={moto.documentId === current.documentId}
          >
            {generationLabel(moto)}
          </FilterChip>
        ))}
      </Stack>
    </Box>
  ) : null;
}
