import type { Meta, StoryObj } from "@storybook/react";
import { ProsConsHeading } from "./ProsConsHeading";

const meta: Meta<typeof ProsConsHeading> = {
  title: "Moto125/Atoms/Specs/ProsConsHeading",
  component: ProsConsHeading,
};
export default meta;

type Story = StoryObj<typeof ProsConsHeading>;

export const Pro: Story = { args: { kind: "pro", label: "Fortalezas" } };
export const Con: Story = { args: { kind: "con", label: "Debilidades" } };
