import type { Meta, StoryObj } from "@storybook/react";
import { ChoiceTile } from "./ChoiceTile";

const meta: Meta<typeof ChoiceTile> = {
  title: "Shared/Atoms/Actions/ChoiceTile",
  component: ChoiceTile,
  args: { children: "Honda" },
};
export default meta;

export const Picture: StoryObj<typeof ChoiceTile> = {};
export const Logo: StoryObj<typeof ChoiceTile> = { args: { variant: "logo" } };
export const SelectedLogo: StoryObj<typeof ChoiceTile> = {
  args: { variant: "logo", pressed: true },
};
export const Add: StoryObj<typeof ChoiceTile> = {
  args: { variant: "add", children: "Add" },
};
