import type { Meta, StoryObj } from "@storybook/react";
import { TextField } from "./TextField";
import { Stack } from "../../layout/Stack/Stack";
import { Box } from "../../layout/Box/Box";

const meta: Meta<typeof TextField> = {
  title: "Generic/Atoms/Forms/TextField",
  component: TextField,
  args: {
    placeholder: "Buscar motos…",
    "aria-label": "Buscar",
  },
};
export default meta;

type Story = StoryObj<typeof TextField>;

export const Default: Story = {
  render: (args) => (
    <Box sx={{ p: "lg", maxWidth: "md" }}>
      <Stack gap="md">
        <TextField {...args} />
        <TextField
          placeholder="Con icono"
          aria-label="Con adorno"
          endAdornment={<span aria-hidden>⌕</span>}
        />
      </Stack>
    </Box>
  ),
};
