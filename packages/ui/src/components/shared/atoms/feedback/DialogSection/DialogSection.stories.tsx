import type { Meta, StoryObj } from "@storybook/react";
import { Dialog } from "../Dialog/Dialog";
import { DialogSection } from "./DialogSection";

const meta: Meta<typeof DialogSection> = {
  title: "Shared/Atoms/Feedback/DialogSection",
  component: DialogSection,
};
export default meta;

type Story = StoryObj<typeof DialogSection>;

export const Default: Story = {
  render: () => (
    <Dialog open placement="center" aria-label="Demo">
      <DialogSection variant="header">Header</DialogSection>
      <DialogSection variant="body">Body (scrolls)</DialogSection>
      <DialogSection variant="footer">Footer</DialogSection>
    </Dialog>
  ),
};
