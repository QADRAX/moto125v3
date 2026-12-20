import { SpecIcon } from "../../../../shared/atoms/icons/SpecIcon.js";
import { Box } from "../../../../shared/atoms/layout/Box/Box.js";
import { Stack } from "../../../../shared/atoms/layout/Stack/Stack.js";
import { Text } from "../../../../shared/atoms/typography/Text/Text.js";
import type { CompareSpecLabelProps } from "./CompareSpecLabel.type.js";

/** Row header of the spec table: icon and name of the figure. */
export function CompareSpecLabel({ icon, children }: CompareSpecLabelProps) {
  return (
    <Stack role="rowheader" direction="row" align="center" gap="sm">
      <Box component="span" color="muted" shrink={0}>
        <SpecIcon name={icon} />
      </Box>
      <Text component="span" variant="caption" tone="default">
        {children}
      </Text>
    </Stack>
  );
}
