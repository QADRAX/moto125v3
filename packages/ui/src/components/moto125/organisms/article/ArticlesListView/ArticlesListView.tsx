import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { useSlots } from "../../../../../types/useSlots.js";
import type { ArticlesListViewProps } from "./ArticlesListView.type.js";
import { articlesListViewStyles } from "./ArticlesListView.styles.js";

/** Articles index / type / paginated list view. */
export function ArticlesListView({
  title,
  articles,
  pagination,
  allEmphasis = true,
  titleVisuallyHidden = false,
  className,
  sx,
  slots,
  slotProps,
}: ArticlesListViewProps) {
  const slot = useSlots(articlesListViewStyles, {
    slots,
    slotProps,
    className,
    sx,
    extras: {
      title: {
        children: title,
        sx: {
          ...(titleVisuallyHidden ? { visibility: "srOnly" as const } : {}),
        },
      },
      grid: { articles, allEmphasis },
    },
  });

  return (
    <slot.root.Component {...slot.root.props}>
      <slot.title.Component {...slot.title.props} />
      <slot.grid.Component {...slot.grid.props} />
      {pagination ? (
        <Box sx={{ mt: "lg" }}>
          <slot.pagination.Component
            {...slot.pagination.props}
            page={pagination.page}
            totalPages={pagination.totalPages}
            baseHref={pagination.baseHref}
            hrefForPage={pagination.hrefForPage}
          />
        </Box>
      ) : null}
    </slot.root.Component>
  );
}
