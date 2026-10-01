import type { Meta, StoryObj } from "@storybook/react";
import { Select } from "./Select.js";
import { Option } from "../Option/Option.js";

const meta: Meta<typeof Select> = {
  title: "generic/atoms/forms/Select",
  component: Select,
};
export default meta;

type Story = StoryObj<typeof Select>;

export const Default: Story = {
  args: {
    "aria-label": "Brand",
    name: "brand",
    children: (
      <>
        <Option value="">All</Option>
        <Option value="a">Alpha (3)</Option>
        <Option value="b" disabled>
          Beta (0)
        </Option>
      </>
    ),
  },
};
