import type { Meta, StoryObj } from "@storybook/react";
import * as React from "react";
import { SearchField } from "./SearchField";

const meta: Meta<typeof SearchField> = {
  title: "Shared/Molecules/Forms/SearchField",
  component: SearchField,
};
export default meta;

type Story = StoryObj<typeof SearchField>;

export const Default: Story = {
  render: () => {
    const [value, setValue] = React.useState("honda");
    return (
      <SearchField
        value={value}
        onValueChange={setValue}
        labels={{ field: "Buscar", placeholder: "Buscar…", clear: "Borrar" }}
      />
    );
  },
};
