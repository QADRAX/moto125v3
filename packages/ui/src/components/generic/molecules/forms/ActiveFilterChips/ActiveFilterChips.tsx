"use client";

import { FilterChip } from "../FilterChip/FilterChip.js";
import { Stack } from "../../../atoms/layout/Stack/Stack.js";
import { Text } from "../../../atoms/typography/Text/Text.js";
import { Anchor } from "../../../atoms/actions/Anchor/Anchor.js";
import { Button } from "../../../atoms/actions/Button/Button.js";
import type { UiLinkComponent } from "../../../../../types/link.js";

export type ActiveFilterChipItem = {
  key: string;
  label: string;
  /** Href that removes this filter (URL mode). */
  href?: string;
  /** Interactive remove handler. */
  onRemove?: () => void;
};

export type ActiveFilterChipsProps = {
  items: ActiveFilterChipItem[];
  clearHref?: string;
  onClear?: () => void;
  clearLabel?: string;
  /**
   * `chip` — bordered removable pills (standalone bars).
   * `plain` — text badges without box/radius (chrome strip).
   */
  variant?: "chip" | "plain";
  /** Host link when hrefs are used. Defaults to `"a"`. */
  Link?: UiLinkComponent | "a";
  /** Aria prefix for remove actions. Default: "Remove". */
  removeLabelPrefix?: string;
};

/** Removable chips summarizing applied filters. */
export function ActiveFilterChips({
  items,
  clearHref,
  onClear,
  clearLabel = "Clear filters",
  variant = "chip",
  Link: LinkComponent = "a",
  removeLabelPrefix = "Remove",
}: ActiveFilterChipsProps) {
  const Link = LinkComponent;
  if (!items.length) return null;

  if (variant === "plain") {
    return (
      <Stack
        direction="row"
        align="center"
        gap="sm"
        minWidthZero
        maxWidth="full"
        nowrap
        scrollbarNone
        overflow="xAuto"
        data-active-filter-chips="plain"
      >
        {items.map((item) => {
          const removeLabel = `${removeLabelPrefix} ${item.label}`;
          const body = (
            <>
              <Text component="span" variant="meta" weight="medium" truncate mb="none">
                {item.label}
              </Text>
              <Text component="span" variant="meta" weight="medium" opacity="muted" mb="none" aria-hidden>
                ×
              </Text>
            </>
          );
          if (item.href) {
            return (
              <Link
                key={item.key}
                href={item.href}
                aria-label={removeLabel}
                title={removeLabel}
                onClick={item.onRemove}
              >
                <Stack
                  component="span"
                  direction="row"
                  align="center"
                  gap="xs"
                  shrink={0}
                  maxWidth="sm"
                >
                  {body}
                </Stack>
              </Link>
            );
          }
          return (
            <Button
              key={item.key}
              type="button"
              variant="text"
              color="inherit"
              fontSize="xs"
              fontWeight="medium"
              textTransform="normalCase"
              aria-label={removeLabel}
              title={removeLabel}
              onClick={item.onRemove}
              sx={{ maxWidth: "sm", shrink: 0, p: "none", minWidth: 0 }}
            >
              <Stack component="span" direction="row" align="center" gap="xs" minWidthZero>
                {body}
              </Stack>
            </Button>
          );
        })}
        {onClear || clearHref ? (
          clearHref ? (
            <Anchor
              href={clearHref}
              onClick={onClear}
              variant="inherit"
              tone="muted"
              underline="hover"
              typography="meta"
              weight="medium"
              shrink={0}
            >
              {clearLabel}
            </Anchor>
          ) : (
            <Button
              type="button"
              variant="text"
              color="default"
              fontSize="xs"
              fontWeight="medium"
              textTransform="normalCase"
              sx={{ shrink: 0 }}
              onClick={onClear}
            >
              {clearLabel}
            </Button>
          )
        ) : null}
      </Stack>
    );
  }

  return (
    <Stack direction="row" wrap gap="sm">
      {items.map((item) => (
        <FilterChip
          key={item.key}
          href={item.href}
          Link={Link}
          onClick={item.onRemove}
          selected
        >
          {item.label} ×
        </FilterChip>
      ))}
      {onClear || clearHref ? (
        <FilterChip href={clearHref} Link={Link} onClick={onClear}>
          {clearLabel}
        </FilterChip>
      ) : null}
    </Stack>
  );
}
