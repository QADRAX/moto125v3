import type { Meta, StoryObj } from "@storybook/react";
import { CardActionArea } from "./CardActionArea";
import { Text } from "../../typography/Text/Text";

const meta: Meta<typeof CardActionArea> = {
  title: "Generic/Atoms/Surfaces/CardActionArea",
  component: CardActionArea,
};
export default meta;

type Story = StoryObj<typeof CardActionArea>;

export const Default: Story = {
  render: () => (
    <CardActionArea
      href="#"
      sx={{ display: "block", border: "default", p: "md" }}
    >
      <Text>Clickable card region</Text>
    </CardActionArea>
  ),
};
