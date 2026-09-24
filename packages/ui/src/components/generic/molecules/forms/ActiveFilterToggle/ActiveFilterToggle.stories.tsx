import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { ActiveFilterToggle } from "./ActiveFilterToggle";

const meta: Meta<typeof ActiveFilterToggle> = {
  title: "Generic/Molecules/Forms/ActiveFilterToggle",
  component: ActiveFilterToggle,
};
export default meta;

type Story = StoryObj<typeof ActiveFilterToggle>;

export const Interactive: Story = {
  render: () => {
    const [checked, setChecked] = useState(true);
    return (
      <div className="p-6">
        <ActiveFilterToggle
          checked={checked}
          onChange={setChecked}
          label="Solo activas"
        />
      </div>
    );
  },
};
