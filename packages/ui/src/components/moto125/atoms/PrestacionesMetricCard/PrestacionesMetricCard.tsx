import { Box } from "../../../generic/atoms/layout/Box/Box.js";
import { Text } from "../../../generic/atoms/typography/Text/Text.js";
import type { PrestacionesMetricCardProps } from "./PrestacionesMetricCard.type.js";

/** Mobile prestaciones metric leaf (bordered card). */
export function PrestacionesMetricCard({ label, value }: PrestacionesMetricCardProps) {
  return (
    <Box border="default" bg="surface" p="sm" shadow="sm">
      <Text variant="overline" mb="none" textAlign="center">
        {label}
      </Text>
      <Text variant="body" mt="xs" mb="none" weight="semibold" textAlign="center">
        {value}
      </Text>
    </Box>
  );
}
