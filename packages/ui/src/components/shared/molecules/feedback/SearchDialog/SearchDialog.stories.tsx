"use client";

import type { Meta, StoryObj } from "@storybook/react";
import * as React from "react";
import { SearchDialog } from "./SearchDialog.js";
import { Button } from "../../../atoms/actions/Button/Button.js";
import { Stack } from "../../../atoms/layout/Stack/Stack.js";

const meta: Meta<typeof SearchDialog> = {
  title: "Shared/Molecules/Feedback/SearchDialog",
  component: SearchDialog,
};
export default meta;

type Story = StoryObj<typeof SearchDialog>;

export const Default: Story = {
  render: () => {
    const [open, setOpen] = React.useState(true);
    const [query, setQuery] = React.useState("");
    return (
      <Stack gap="md" p="md">
        <Button type="button" onClick={() => setOpen(true)}>
          Open search
        </Button>
        <SearchDialog
          open={open}
          onOpenChange={setOpen}
          query={query}
          onQueryChange={setQuery}
          onSubmit={() => undefined}
          labels={{
            title: "Search",
            description: "Articles and reviews",
            field: "Search",
            clear: "Clear",
            close: "Close",
            placeholder: "Search…",
          }}
        />
      </Stack>
    );
  },
};
