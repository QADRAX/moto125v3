import { Box } from "../../../atoms/layout/Box/Box.js";
import { Anchor } from "../../../atoms/actions/Anchor/Anchor.js";
import { Text } from "../../../atoms/typography/Text/Text.js";
import {
  pageHrefFromBase,
  type PaginationProps,
} from "./Pagination.type.js";

const linkSx = {
  px: "sm" as const,
  py: "xs" as const,
  border: "default" as const,
  rounded: "md" as const,
  hoverBg: "subtle" as const,
  transition: "colors" as const,
};

/**
 * Windowed pagination nav (moto125-ui Pagination parity).
 */
export function Pagination({
  page,
  totalPages,
  hrefForPage,
  baseHref = "",
  className,
  sx,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const href = (p: number) =>
    hrefForPage ? hrefForPage(p) : pageHrefFromBase(baseHref, p);

  const windowSize = 5;
  const start = Math.max(1, page - Math.floor(windowSize / 2));
  const end = Math.min(totalPages, start + windowSize - 1);
  const pages = Array.from({ length: end - start + 1 }, (_, i) => start + i);

  return (
    <Box
      component="nav"
      aria-label="Paginación"
      sx={{
        mt: "lg",
        display: "flex",
        alignItems: "center",
        gap: "sm",
        flexWrap: "wrap",
        ...sx,
      }}
      className={className}
    >
      {page > 1 ? (
        <Anchor href={href(page - 1)} rel="prev" sx={linkSx}>
          Anterior
        </Anchor>
      ) : null}

      {start > 1 ? (
        <>
          <Anchor href={href(1)} sx={linkSx}>
            1
          </Anchor>
          {start > 2 ? (
            <Text component="span" sx={{ px: "sm" }}>
              …
            </Text>
          ) : null}
        </>
      ) : null}

      {pages.map((p) => (
        <Anchor
          key={p}
          href={href(p)}
          aria-current={p === page ? "page" : undefined}
          sx={{
            ...linkSx,
            ...(p === page
              ? { bg: "overlaySoft", fontWeight: "medium" }
              : {}),
          }}
        >
          {p}
        </Anchor>
      ))}

      {end < totalPages ? (
        <>
          {end < totalPages - 1 ? (
            <Text component="span" sx={{ px: "sm" }}>
              …
            </Text>
          ) : null}
          <Anchor href={href(totalPages)} sx={linkSx}>
            {totalPages}
          </Anchor>
        </>
      ) : null}

      {page < totalPages ? (
        <Anchor href={href(page + 1)} rel="next" sx={linkSx}>
          Siguiente
        </Anchor>
      ) : null}
    </Box>
  );
}
