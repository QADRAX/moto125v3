"use client";

import { IconButton } from "../../../../shared/atoms/actions/IconButton/IconButton.js";
import { GridIcon } from "../../../../shared/atoms/icons/GridIcon.js";
import { MediaListIcon } from "../../../../shared/atoms/icons/MediaListIcon.js";
import { Text } from "../../../../shared/atoms/typography/Text/Text.js";
import { VIEW_TOGGLE_ICON_SIZE } from "./ViewToggle.constants.js";
import type { ViewToggleProps } from "./ViewToggle.type.js";

/** One-tap switch between grid and list. Shows the view it leads to. */
export function ViewToggle({ value, labels, onChange }: ViewToggleProps) {
  const next = value === "list" ? "grid" : "list";
  const Icon = next === "list" ? MediaListIcon : GridIcon;
  const actionLabel = next === "list" ? labels.showList : labels.showGrid;

  return (
    <IconButton
      type="button"
      variant="standard"
      size="comfortable"
      aria-label={actionLabel}
      title={actionLabel}
      onClick={() => onChange(next)}
    >
      <Icon size={VIEW_TOGGLE_ICON_SIZE} />
      <Text
        component="span"
        variant="dockAction"
        truncate
        maxWidth="sm"
        inlineFrom="sm"
        mb="none"
      >
        {labels[next]}
      </Text>
    </IconButton>
  );
}
