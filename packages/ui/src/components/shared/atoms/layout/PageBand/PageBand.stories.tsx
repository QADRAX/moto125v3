import type { Meta, StoryObj } from "@storybook/react";
import { PageBand } from "./PageBand";

const meta: Meta<typeof PageBand> = {
  title: "Shared/Atoms/Layout/PageBand",
  component: PageBand,
  args: { children: "Title and action" },
};
export default meta;

export const Default: StoryObj<typeof PageBand> = {};
