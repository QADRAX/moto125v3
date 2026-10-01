import type { Meta, StoryObj } from "@storybook/react";
import { CatalogFilterShell } from "./CatalogFilterShell.js";
import { Text } from "../../../atoms/typography/Text/Text.js";

const meta: Meta<typeof CatalogFilterShell> = {
  title: "generic/molecules/forms/CatalogFilterShell",
  component: CatalogFilterShell,
};
export default meta;

type Story = StoryObj<typeof CatalogFilterShell>;

export const Default: Story = {
  args: {
    "aria-label": "Filters",
    children: <Text variant="caption">Filter chrome</Text>,
  },
};

export const Embedded: Story = {
  args: {
    embedded: true,
    "aria-label": "Embedded filters",
    children: <Text variant="caption">No sticky shell</Text>,
  },
};
