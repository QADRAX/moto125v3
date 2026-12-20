import { MeterBar } from "../../../../shared/atoms/data/MeterBar/MeterBar.js";
import { SpecIcon } from "../../../../shared/atoms/icons/SpecIcon.js";
import { Box } from "../../../../shared/atoms/layout/Box/Box.js";
import { Stack } from "../../../../shared/atoms/layout/Stack/Stack.js";
import { Heading } from "../../../../shared/atoms/typography/Heading/Heading.js";
import { Text } from "../../../../shared/atoms/typography/Text/Text.js";
import { fmtNum } from "../../moto/MotoFichaTecnicaBlock/MotoFichaTecnicaBlock.utils.js";
import type { CompareMeasureProps } from "./CompareMeasure.type.js";
import { barShare } from "./CompareMeasure.utils.js";

/** One measured figure compared with bars from zero. */
export function CompareMeasure({ icon, title, rows }: CompareMeasureProps) {
  return (
    <Stack
      gap="md"
      minWidthZero
      p="md"
      border="default"
      rounded="md"
      bg="surface"
    >
      <Stack direction="row" align="center" gap="sm">
        <Box color="primary" shrink={0}>
          <SpecIcon name={icon} size={22} />
        </Box>
        <Heading level={3} appearance="subsection">
          {title}
        </Heading>
      </Stack>
      {rows.map(({ id, name, note, unit, value, fallback, best }) => {
        const share = barShare(rows, unit, value);
        return (
          <Stack key={id} gap="xs">
            <Stack direction="row" align="end" justify="between" gap="md">
              <Text component="span" variant="caption" tone="default">
                {name}
                {note ? (
                  <Text component="span" variant="caption">
                    {" "}
                    · {note}
                  </Text>
                ) : null}
              </Text>
              {value != null ? (
                <Text
                  component="span"
                  variant="figure"
                  tone={best ? "primary" : undefined}
                >
                  {fmtNum(value)}{" "}
                  <Text component="span" variant="caption">
                    {unit}
                  </Text>
                </Text>
              ) : (
                <Text component="span" variant="caption">
                  {fallback}
                </Text>
              )}
            </Stack>
            {share != null ? <MeterBar value={share} highlight={best} /> : null}
          </Stack>
        );
      })}
    </Stack>
  );
}
