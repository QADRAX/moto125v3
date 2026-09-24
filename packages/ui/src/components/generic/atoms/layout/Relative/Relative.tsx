import { Box } from "../Box/Box.js";
import type { RelativeProps } from "./Relative.type.js";

/** `position: relative` wrapper — prefer over Box + sx position. */
export function Relative({ children, className }: RelativeProps) {
  return (
    <Box className={className} sx={{ position: "relative" }}>
      {children}
    </Box>
  );
}
