import type { Meta, StoryObj } from "@storybook/react";
import { ListboxOption } from "./ListboxOption";

const meta: Meta<typeof ListboxOption> = {
  title: "Shared/Atoms/Navigation/ListboxOption",
  component: ListboxOption,
};
export default meta;

type Story = StoryObj<typeof ListboxOption>;

export const Default: Story = {
  render: () => (
    <div role="listbox" aria-label="Demo">
      <ListboxOption href="#a" active>
        Active
      </ListboxOption>
      <ListboxOption href="#b">Idle</ListboxOption>
    </div>
  ),
};
