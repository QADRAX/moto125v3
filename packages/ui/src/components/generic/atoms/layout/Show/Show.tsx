import { Box } from "../Box/Box.js";
import type { ShowProps } from "./Show.type.js";

/**
 * Responsive visibility wrapper (maps to `visibleFrom` / `visibleUntil` sx tokens).
 */
export function Show({
  children,
  from,
  until,
  className,
  pt,
  pb,
  py,
  width,
}: ShowProps) {
  return (
    <Box
      className={className}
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
