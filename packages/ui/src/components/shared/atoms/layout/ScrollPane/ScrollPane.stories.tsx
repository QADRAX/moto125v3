import type { Meta, StoryObj } from "@storybook/react";
import { ScrollPane } from "./ScrollPane";

const meta: Meta<typeof ScrollPane> = {
  title: "Shared/Atoms/Layout/ScrollPane",
  component: ScrollPane,
  args: {
    "aria-label": "Lista",
    children: Array.from({ length: 30 }, (_, i) => <p key={i}>Fila {i + 1}</p>),
  },
};
export default meta;

export const Default: StoryObj<typeof ScrollPane> = {};
