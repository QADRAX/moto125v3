import type { Meta, StoryObj } from "@storybook/react";
import { LogoBox } from "./LogoBox";

const meta: Meta<typeof LogoBox> = {
  title: "Shared/Atoms/Media/LogoBox",
  component: LogoBox,
  args: {
    name: "Brand",
    src: "https://placehold.co/300x160/ffffff/111111/png?text=Brand",
    size: "lg",
  },
};
export default meta;

export const Logo: StoryObj<typeof LogoBox> = {};
export const NameFallback: StoryObj<typeof LogoBox> = {
  args: { src: undefined },
};
