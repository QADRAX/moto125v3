"use client";

import * as React from "react";
import { ListItem } from "../../../../shared/atoms/layout/ListItem/ListItem.js";
import { Stack } from "../../../../shared/atoms/layout/Stack/Stack.js";
import { IconButton } from "../../../../shared/atoms/actions/IconButton/IconButton.js";
import { VisuallyHidden } from "../../../../shared/atoms/typography/VisuallyHidden/VisuallyHidden.js";
import { SearchIcon } from "../../../../shared/atoms/icons/SearchIcon.js";
import { SearchDialog } from "../../../../shared/molecules/feedback/SearchDialog/SearchDialog.js";
import type { HeaderSearchProps } from "./HeaderSearch.type.js";

export function HeaderSearch({ onSearch, labels }: HeaderSearchProps) {
  const [open, setOpen] = React.useState(false);

  return (
    <ListItem position="relative">
      <Stack direction="row" align="center" gap="none">
        <IconButton
          type="button"
          variant="ghost"
          size="comfortable"
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-controls="header-search-dialog"
          onClick={() => setOpen(true)}
        >
          <SearchIcon />
          <VisuallyHidden>{labels.open}</VisuallyHidden>
        </IconButton>

        <SearchDialog
          id="header-search-dialog"
          open={open}
          onOpenChange={setOpen}
          onSubmit={(query) => onSearch?.(query)}
          labels={labels}
        />
      </Stack>
    </ListItem>
  );
}
