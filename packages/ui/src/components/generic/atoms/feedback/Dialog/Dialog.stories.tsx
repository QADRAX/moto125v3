import type { Meta, StoryObj } from "@storybook/react";
import { Dialog } from "./Dialog";
import { Overlay } from "../Overlay/Overlay";
import { Text } from "../../typography/Text/Text";
import { Stack } from "../../layout/Stack/Stack";
import { Button } from "../../actions/Button/Button";

const meta: Meta<typeof Dialog> = {
  title: "Generic/Atoms/Feedback/Dialog",
  component: Dialog,
  args: {
    open: true,
    placement: "topCenter",
  },
  argTypes: {
    placement: {
      control: "select",
      options: ["topCenter", "center"],
    },
    open: { control: "boolean" },
  },
};
export default meta;

type Story = StoryObj<typeof Dialog>;

export const WithOverlay: Story = {
  render: () => (
    <>
      <Overlay open />
      <Dialog open placement="topCenter" sx={{ p: "lg", maxWidth: "card" }}>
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
    sx: {
      p: "md",
      border: "default",
      bg: "white",
      shadow: "md",
      maxWidth: "card",
    },
  },
};
