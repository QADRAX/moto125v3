import type { Meta, StoryObj } from "@storybook/react";
import { ScrollCue } from "./ScrollCue";

const meta: Meta<typeof ScrollCue> = {
  title: "Shared/Atoms/Actions/ScrollCue",
  component: ScrollCue,
  args: { children: "Leer artículo" },
  decorators: [
    (Story) => (
      <div style={{ background: "#111", padding: 24, textAlign: "center" }}>
        <Story />
      </div>
    ),
  ],
};
export default meta;

export const Default: StoryObj<typeof ScrollCue> = {};
