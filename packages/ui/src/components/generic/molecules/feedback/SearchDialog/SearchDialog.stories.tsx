"use client";

import type { Meta, StoryObj } from "@storybook/react";
import * as React from "react";
import { SearchDialog } from "./SearchDialog.js";
import { Button } from "../../../atoms/actions/Button/Button.js";
import { Stack } from "../../../atoms/layout/Stack/Stack.js";

const meta: Meta<typeof SearchDialog> = {
  title: "Generic/Molecules/Feedback/SearchDialog",
  component: SearchDialog,
};
export default meta;

type Story = StoryObj<typeof SearchDialog>;

export const Default: Story = {
  render: () => {
    const [open, setOpen] = React.useState(true);
    return (
      <Stack gap="md" p="md">
        <Button type="button" onClick={() => setOpen(true)}>
          Open search
        </Button>
        <SearchDialog
          open={open}
          onOpenChange={setOpen}
          onSubmit={() => undefined}
          labels={{
            dialog: "Search",
            field: "Search",
            submit: "Search",
            close: "Close",
            placeholder: "Search…",
          }}
        />
      </Stack>
    );
  },
};
