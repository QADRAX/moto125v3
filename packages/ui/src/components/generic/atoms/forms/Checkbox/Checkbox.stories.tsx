import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { Checkbox } from "./Checkbox";
import { Text } from "../../typography/Text/Text";
import { Box } from "../../layout/Box/Box";

const meta: Meta<typeof Checkbox> = {
  title: "Generic/Atoms/Forms/Checkbox",
  component: Checkbox,
};
export default meta;

type Story = StoryObj<typeof Checkbox>;

export const Default: Story = {
  render: function Render() {
    const [on, setOn] = useState(false);
    return (
      <Box
        component="label"
        sx={{
          display: "inlineFlex",
          alignItems: "center",
          gap: "sm",
          p: "lg",
          cursor: "pointer",
        }}
      >
        <Checkbox checked={on} onChange={setOn} />
        <Text variant="caption">Acepto</Text>
      </Box>
    );
  },
};
