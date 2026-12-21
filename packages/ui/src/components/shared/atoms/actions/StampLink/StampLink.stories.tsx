import type { Meta, StoryObj } from "@storybook/react";
import { StampLink } from "./StampLink";

const meta: Meta<typeof StampLink> = {
  title: "Shared/Atoms/Actions/StampLink",
  component: StampLink,
  args: {
    href: "#",
    label: "Probada",
    detail: " por moto125",
    ariaLabel: "Probada por moto125: leer la prueba",
  },
};
export default meta;

export const Default: StoryObj<typeof StampLink> = {};
