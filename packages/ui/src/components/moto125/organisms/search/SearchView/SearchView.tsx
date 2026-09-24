"use client";

import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";
import { Form } from "../../../../generic/atoms/layout/Form/Form.js";
import { Stack } from "../../../../generic/atoms/layout/Stack/Stack.js";
import { List } from "../../../../generic/atoms/layout/List/List.js";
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
}: SearchViewProps) {
  useUiMessages();
  const rangeEnd = rangeStart + results.length - 1;

  return (
    <Container>
      <Heading level={1} appearance="page" mb="md">
        Buscar
      </Heading>

      <Form action={formAction} method="get" role="search">
        <Stack direction="row" gap="sm" mb="lg">
          <TextField
            type="search"
            name="q"
            defaultValue={query}
            placeholder="Buscar artículos…"
            aria-label="Buscar"
          />
          <Button type="submit" variant="outlined">
            Buscar
          </Button>
        </Stack>
      </Form>

      {!query ? null : total === 0 ? (
        <Text component="p" variant="muted" opacity="muted">
          No hay resultados para “{query}”.
        </Text>
      ) : (
        <>
          <Text component="p" variant="caption" mb="sm" opacity="muted">
            Mostrando{" "}
            <Text component="strong" weight="bold">
              {rangeStart}
            </Text>
            –
            <Text component="strong" weight="bold">
              {rangeEnd}
            </Text>{" "}
            de{" "}
            <Text component="strong" weight="bold">
              {total}
            </Text>{" "}
            resultados
          </Text>

          <List gap="md">
            {results.map(({ article, snippetHtml }) => (
              <SearchResultRow
                key={article.documentId}
                article={article}
                snippetHtml={snippetHtml}
              />
            ))}
          </List>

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
