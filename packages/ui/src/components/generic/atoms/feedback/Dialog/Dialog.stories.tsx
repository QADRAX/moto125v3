import type { Meta, StoryObj } from "@storybook/react";
import { Dialog } from "./Dialog";
import { Overlay } from "../Overlay/Overlay";
import { Text } from "../../typography/Text/Text";
import { Stack } from "../../layout/Stack/Stack";
import { Button } from "../../actions/Button/Button";

const meta: Meta<typeof Dialog> = {
  title: "Generic/Atoms/Feedback/Dialog",
  component: Dialog,
};
export default meta;

type Story = StoryObj<typeof Dialog>;

export const WithOverlay: Story = {
  render: () => (
    <>
      <Overlay open />
      <Dialog open placement="topCenter" className="p-6 max-w-sm">
        <Stack gap="md">
          <Text>Dialog surface paired with Overlay backdrop.</Text>
          <Button variant="contained">Aceptar</Button>
        </Stack>
      </Dialog>
    </>
  ),
};

export const Default: Story = {
  args: {
    open: true,
    children: "Simple dialog content",
    className: "p-4 border border-[var(--color-border)] bg-white shadow-md",
  },
};
