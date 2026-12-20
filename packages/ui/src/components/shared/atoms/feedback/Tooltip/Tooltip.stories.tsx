import type { Meta, StoryObj } from "@storybook/react";
import { SpecIcon } from "../../icons/SpecIcon";
import { Tooltip } from "./Tooltip";

const meta: Meta<typeof Tooltip> = {
  title: "shared/atoms/feedback/Tooltip",
  component: Tooltip,
  args: { label: "Potencia", children: <SpecIcon name="power" /> },
};
export default meta;

export const Default: StoryObj<typeof Tooltip> = {};
