import type { Meta, StoryObj } from "@storybook/react";
import { DialogHeader } from "./DialogHeader";

const meta: Meta<typeof DialogHeader> = {
  title: "Shared/Molecules/Feedback/DialogHeader",
  component: DialogHeader,
};
export default meta;

type Story = StoryObj<typeof DialogHeader>;

export const Default: Story = {
  args: {
    title: "Buscar artículos",
    titleId: "title",
    description: "Pruebas, comparativas y noticias.",
    descriptionId: "description",
    onClose: () => undefined,
    closeLabel: "Cerrar",
  },
};
