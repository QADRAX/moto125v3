import type { Meta, StoryObj } from "@storybook/react";
import * as React from "react";
import { Stack } from "../../../atoms/layout/Stack/Stack.js";
import { Text } from "../../../atoms/typography/Text/Text.js";
import { PaginationPageSize } from "./PaginationPageSize";

const meta: Meta<typeof PaginationPageSize> = {
  title: "Generic/Molecules/Navigation/PaginationPageSize",
  component: PaginationPageSize,
};
export default meta;

type Story = StoryObj<typeof PaginationPageSize>;

export const InSummary: Story = {
  render: function InSummaryStory() {
    const [pageSize, setPageSize] = React.useState(12);
    return (
      <Stack direction="row" align="center" gap="xs">
        <Text component="span" variant="dockMeta" mb="none" opacity="muted">
          Pág. 1/6 · 72 resultados ·
        </Text>
        <PaginationPageSize
          value={pageSize}
          onChange={setPageSize}
          labels={{
            pageSize: "Por página",
            pageSizeValue: "{size} por página",
          }}
        />
      </Stack>
    );
  },
};
