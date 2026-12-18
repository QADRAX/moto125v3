import type { Meta, StoryObj } from "@storybook/react";
import { Dialog } from "./Dialog";
import { Overlay } from "../Overlay/Overlay";
import { Text } from "../../typography/Text/Text";
import { DialogSection } from "../DialogSection/DialogSection";
import { DialogHeader } from "../../../molecules/feedback/DialogHeader/DialogHeader";
import { Button } from "../../actions/Button/Button";

const meta: Meta<typeof Dialog> = {
  title: "Shared/Atoms/Feedback/Dialog",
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
      <Dialog open placement="topCenter" size="sm" aria-label="Demo">
        <DialogHeader
          title="Dialog"
          titleId="demo-title"
          onClose={() => undefined}
          closeLabel="Cerrar"
        />
        <DialogSection variant="body">
          <Text>Dialog surface paired with Overlay backdrop.</Text>
        </DialogSection>
        <DialogSection variant="footer">
          <Button variant="contained">Aceptar</Button>
        </DialogSection>
      </Dialog>
    </>
  ),
};

export const Default: Story = {
  args: {
    open: true,
    size: "sm",
    children: <DialogSection>Simple dialog content</DialogSection>,
  },
};
