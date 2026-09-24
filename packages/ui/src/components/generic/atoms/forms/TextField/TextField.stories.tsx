import type { Meta, StoryObj } from "@storybook/react";
import { TextField } from "./TextField";
import { Stack } from "../../layout/Stack/Stack";

const meta: Meta<typeof TextField> = {
  title: "Generic/Atoms/Forms/TextField",
  component: TextField,
};
export default meta;

type Story = StoryObj<typeof TextField>;

export const Default: Story = {
  render: () => (
    <Stack gap="md" className="p-6 max-w-md">
      <TextField placeholder="Buscar motos…" aria-label="Buscar" />
      <TextField
        placeholder="Con icono"
        aria-label="Con adorno"
        endAdornment={<span aria-hidden>⌕</span>}
      />
    </Stack>
  ),
};
