import { Box } from "../Box/Box.js";
import type { ShowProps } from "./Show.type.js";

/**
 * Responsive visibility wrapper (maps to `visibleFrom` / `visibleUntil` sx tokens).
 * Inside a parent with `data-ui-reveal-frame="swap"`, layers crossfade instead of
 * hard-hiding (see HeaderBar).
 */
export function Show({ children, from, until, pt, pb, py, width }: ShowProps) {
  return (
    <Box
      pt={pt ?? py}
      pb={pb ?? py}
      width={width}
      sx={{
        ...(from ? { visibleFrom: from } : {}),
        ...(until ? { visibleUntil: until } : {}),
      }}
    >
      {children}
    </Box>
  );
}
