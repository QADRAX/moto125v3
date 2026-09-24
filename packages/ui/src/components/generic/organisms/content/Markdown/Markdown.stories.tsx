import type { Meta, StoryObj } from "@storybook/react";
import { Markdown } from "./Markdown";

const sample = `## Heading de prueba

Párrafo con **negrita**, *cursiva* y un [enlace](https://moto125.cc).

- Lista uno
- Lista dos

> Cita de ejemplo

| Spec | Valor |
| --- | --- |
| Cilindrada | 125 cc |
| Potencia | 15 CV |
`;

const meta: Meta<typeof Markdown> = {
  title: "Generic/Organisms/Content/Markdown",
  component: Markdown,
};
export default meta;

type Story = StoryObj<typeof Markdown>;

export const Default: Story = {
  args: { source: sample },
};
