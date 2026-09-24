"use client";
import { formatMessage } from "../../../../../messages/merge.js";
import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";

import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Stack } from "../../../../generic/atoms/layout/Stack/Stack.js";
import { Container } from "../../../../generic/atoms/layout/Container/Container.js";
import { Heading } from "../../../../generic/atoms/typography/Heading/Heading.js";
import { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import { TextField } from "../../../../generic/atoms/forms/TextField/TextField.js";
import { Button } from "../../../../generic/atoms/actions/Button/Button.js";
import { Pagination } from "../../../../generic/molecules/navigation/Pagination/Pagination.js";
import { SearchResultRow } from "../../../molecules/search/SearchResultRow/SearchResultRow.js";
import type { SearchViewProps } from "./SearchView.type.js";

/** Search page UI: form + results + pagination (search logic outside). */
export function SearchView({
  query,
  results,
  total,
  rangeStart,
  formAction = "/buscar",
  pagination,
  className,
  sx,
}: SearchViewProps) {
  const m = useUiMessages();
  const rangeEnd = rangeStart + results.length - 1;

  return (
    <Container className={className} sx={sx}>
      <Heading
        level={1}
        sx={{
          mb: "md",
          fontSize: "2xl",
          font: "heading",
          fontWeight: "bold",
          textTransform: "uppercase",
        }}
      >
        Buscar
      </Heading>

      <Stack
        component="form"
        direction="row"
        gap="sm"
        action={formAction}
        method="get"
        role="search"
        sx={{ mb: "lg" }}
      >
        <TextField
          type="search"
          name="q"
          defaultValue={query}
          placeholder="Buscar artículos…"
          aria-label="Buscar"
          sx={{ width: "full", rounded: "md", border: "default", px: "sm", py: "sm" }}
        />
        <Button type="submit" variant="outlined">
          Buscar
        </Button>
      </Stack>

      {!query ? null : total === 0 ? (
        <Text component="p" sx={{ opacity: "muted" }}>
          No hay resultados para “{query}”.
        </Text>
      ) : (
        <>
          <Text component="p" sx={{ mb: "sm", fontSize: "sm", opacity: "muted" }}>
            Mostrando{" "}
            <Text component="strong" sx={{ fontWeight: "bold" }}>
              {rangeStart}
            </Text>
            –
            <Text component="strong" sx={{ fontWeight: "bold" }}>
              {rangeEnd}
            </Text>{" "}
            de{" "}
            <Text component="strong" sx={{ fontWeight: "bold" }}>
              {total}
            </Text>{" "}
            resultados
          </Text>

          <Box
            component="ul"
            sx={{ spaceY: "md", listStyle: "none", m: "none", p: "none" }}
          >
            {results.map(({ article, snippetHtml }) => (
              <SearchResultRow
                key={article.documentId}
                article={article}
                snippetHtml={snippetHtml}
              />
            ))}
          </Box>

          {pagination ? (
            <Pagination
              page={pagination.page}
              totalPages={pagination.totalPages}
              hrefForPage={pagination.hrefForPage}
            />
          ) : null}
        </>
      )}
    </Container>
  );
}
