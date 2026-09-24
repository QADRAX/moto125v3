import type { Meta, StoryObj } from "@storybook/react";
import { VisuallyHidden } from "./VisuallyHidden";
import { Button } from "../../actions/Button/Button";

const meta: Meta<typeof VisuallyHidden> = {
  title: "Generic/Atoms/Typography/VisuallyHidden",
  component: VisuallyHidden,
};
export default meta;

type Story = StoryObj<typeof VisuallyHidden>;

export const Default: Story = {
  render: () => (
    <Button variant="contained">
      ×
      <VisuallyHidden>Cerrar</VisuallyHidden>
    </Button>
  ),
};
