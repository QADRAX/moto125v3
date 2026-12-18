import type { Meta, StoryObj } from "@storybook/react";
import { listMotos } from "@moto125/ui-fixtures/loaders";
import { MotoAlternatives } from "./MotoAlternatives";

const meta: Meta<typeof MotoAlternatives> = {
  title: "Moto125/Organisms/Moto/MotoAlternatives",
  component: MotoAlternatives,
};
export default meta;

export const FromMirror: StoryObj<typeof MotoAlternatives> = {
  render: () => {
    const motos = listMotos({ limit: 8 });
    return (
      <MotoAlternatives
        id="alternativas"
        groups={[
          { id: "type", label: "Moto naked", motos: motos.slice(0, 4) },
          { id: "brand", label: "Más de Honda", motos: motos.slice(4) },
        ]}
      />
    );
  },
};
