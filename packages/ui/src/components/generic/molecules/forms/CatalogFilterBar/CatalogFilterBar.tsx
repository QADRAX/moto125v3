"use client";

import * as React from "react";
import { Form } from "../../../atoms/layout/Form/Form.js";
import { Stack } from "../../../atoms/layout/Stack/Stack.js";
import { Box } from "../../../atoms/layout/Box/Box.js";
import { Text } from "../../../atoms/typography/Text/Text.js";
import { TextField } from "../../../atoms/forms/TextField/TextField.js";
import { Button } from "../../../atoms/actions/Button/Button.js";
import { Anchor } from "../../../atoms/actions/Anchor/Anchor.js";
import { ActiveFilterToggle } from "../ActiveFilterToggle/ActiveFilterToggle.js";
import { ActiveFilterChips } from "../ActiveFilterChips/ActiveFilterChips.js";
import type { CatalogFilterBarProps } from "./CatalogFilterBar.type.js";

export type { CatalogFilterBarProps } from "./CatalogFilterBar.type.js";

/**
 * Sticky filter shell: search + optional active toggle + facet children + chips.
 * Supports GET/URL mode or interactive callbacks for Storybook / client state.
 */
export function CatalogFilterBar({
  action = "#",
  searchName = "q",
  searchDefaultValue = "",
  searchValue,
  onSearchValueChange,
  onSearchSubmit,
  searchPlaceholder,
  searchAriaLabel,
  submitLabel = "Buscar",
  hiddenFields,
  activeToggle,
  chips,
  clearHref,
  onClear,
  clearLabel,
  resultSummary,
  children,
  Link: LinkComponent = "a",
}: CatalogFilterBarProps) {
  const Link = LinkComponent;
  const interactive = Boolean(onSearchSubmit || onSearchValueChange);
  const [draft, setDraft] = React.useState(searchDefaultValue);

  React.useEffect(() => {
    if (searchValue !== undefined) setDraft(searchValue);
  }, [searchValue]);

  const value = searchValue !== undefined ? searchValue : draft;

  const handleSubmit = (e: React.FormEvent) => {
    if (!onSearchSubmit) return;
    e.preventDefault();
    onSearchSubmit(value);
  };

  return (
    <Box
      mb="lg"
      position="sticky"
      border="default"
      rounded="none"
      bg="surface"
      p="md"
      shadow="md"
      style={{ top: "var(--moto125-header-offset, 3.5rem)", zIndex: 40 }}
    >
      <Stack gap="md">
        <Form
          action={interactive ? undefined : action}
          method={interactive ? undefined : "get"}
          role="search"
          onSubmit={handleSubmit}
        >
          {!interactive && hiddenFields
            ? Object.entries(hiddenFields).map(([k, v]) => (
                <input key={k} type="hidden" name={k} value={v} />
              ))
            : null}
          <Stack direction="row" gap="sm" align="center" wrap>
            <TextField
              type="search"
              name={interactive ? undefined : searchName}
              value={interactive || searchValue !== undefined ? value : undefined}
              defaultValue={
                interactive || searchValue !== undefined
                  ? undefined
                  : searchDefaultValue
              }
              onChange={(e) => {
                const next = e.target.value;
                setDraft(next);
                onSearchValueChange?.(next);
              }}
              placeholder={searchPlaceholder}
              aria-label={searchAriaLabel ?? searchPlaceholder}
            />
            <Button type="submit" variant="outlined" size="medium">
              {submitLabel}
            </Button>
            {activeToggle ? (
              activeToggle.onChange ? (
                <ActiveFilterToggle
                  checked={activeToggle.checked}
                  onChange={activeToggle.onChange}
                  label={activeToggle.label}
                />
              ) : activeToggle.href ? (
                <Anchor
                  component={Link}
                  href={activeToggle.href}
                  variant="inherit"
                  underline="none"
                  shrink={0}
                  display="inlineFlex"
                  sx={{ pointerEvents: "auto" }}
                >
                  <Stack sx={{ display: "inlineFlex", pointerEvents: "none" }}>
                    <ActiveFilterToggle
                      checked={activeToggle.checked}
                      onChange={() => undefined}
                      label={activeToggle.label}
                    />
                  </Stack>
                </Anchor>
              ) : null
            ) : null}
          </Stack>
        </Form>

        {children}

        {chips?.length ? (
          <ActiveFilterChips
            items={chips}
            clearHref={clearHref}
            onClear={onClear}
            clearLabel={clearLabel}
            Link={Link}
          />
        ) : null}

        {resultSummary ? (
          <Text component="p" variant="caption" opacity="muted" mb="none">
            {resultSummary}
          </Text>
        ) : null}
      </Stack>
    </Box>
  );
}
