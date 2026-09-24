import type { Meta, StoryObj } from "@storybook/react";
import { Figure } from "./Figure";
import { Image } from "../../media/Image/Image";

const meta: Meta<typeof Figure> = {
  title: "Generic/Atoms/Layout/Figure",
  component: Figure,
};
export default meta;

type Story = StoryObj<typeof Figure>;

export const WithCaption: Story = {
  render: () => (
    <Figure caption="Zontes 125V en prueba de carretera" className="max-w-md">
      <Image
        src="https://moto125storage.blob.core.windows.net/strapi/assets/f024_65a1d1c947.jpg"
        alt="Moto en carretera"
        fullWidth
        className="rounded"
      />
    </Figure>
  ),
};

export const Default: Story = {
  render: () => (
    <Figure>
      <Image
        src="https://moto125storage.blob.core.windows.net/strapi/assets/f024_65a1d1c947.jpg"
        alt="Sin pie"
        fullWidth
        className="max-w-xs"
      />
    </Figure>
  ),
};
