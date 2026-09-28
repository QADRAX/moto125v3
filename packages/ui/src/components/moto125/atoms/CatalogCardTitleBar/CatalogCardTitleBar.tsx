import { Box } from "../../../generic/atoms/layout/Box/Box.js";
import { cn } from "../../../../utils/cn.js";
import type { CatalogCardTitleBarProps } from "./CatalogCardTitleBar.type.js";

/**
 * Fixed-height title strip for catalog cards.
 * Surface + heading by default; primary + white on ancestor `group-hover`.
 */
const TITLE_BAR_CLASS =
  "flex h-10 shrink-0 min-w-0 items-center gap-1 border-t border-[var(--color-border)] bg-[var(--color-surface)] px-3 text-[var(--color-heading)] transition-colors duration-200 group-hover:bg-[var(--color-primary)] group-hover:text-white";

export function CatalogCardTitleBar({
  children,
  endAdornment,
  className,
}: CatalogCardTitleBarProps) {
  return (
    <Box className={cn(TITLE_BAR_CLASS, className)}>
      <Box className="min-w-0 flex-1 truncate">{children}</Box>
      {endAdornment ? (
        <Box className="inline-flex shrink-0 text-inherit">{endAdornment}</Box>
      ) : null}
    </Box>
  );
}
