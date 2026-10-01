import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Stack } from "../../../../generic/atoms/layout/Stack/Stack.js";
import type { CatalogCardTitleBarProps } from "./CatalogCardTitleBar.type.js";

/**
 * Fixed-height title strip for catalog cards.
 * Surface + heading by default; primary + white on ancestor `group-hover`.
 */
export function CatalogCardTitleBar({
  children,
  endAdornment,
}: CatalogCardTitleBarProps) {
  return (
    <Box shell="catalogCardTitle">
      <Stack direction="row" align="center" gap="xs" minWidthZero>
        <Box grow minWidthZero truncate>
          {children}
        </Box>
        {endAdornment ? (
          <Box display="inlineFlex" shrink={0} color="inherit">
            {endAdornment}
          </Box>
        ) : null}
      </Stack>
    </Box>
  );
}
