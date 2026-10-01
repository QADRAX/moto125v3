import type { Meta, StoryObj } from "@storybook/react";
import { Figure } from "./Figure";
import { Image } from "../../media/Image/Image";

const meta: Meta<typeof Figure> = {
  title: "Generic/Atoms/Layout/Figure",
  component: Figure,
};
export default meta;

type Story = StoryObj<typeof Figure>;

const sampleSrc =
  "https://moto125storage.blob.core.windows.net/strapi/assets/f024_65a1d1c947.jpg";

export const WithCaption: Story = {
  render: () => (
    <Figure
      caption="Zontes 125V en prueba de carretera"
      sx={{ maxWidth: "md" }}
    >
      <Image
        src={sampleSrc}
        alt="Moto en carretera"
        fullWidth
        fit="cover"
        aspectRatio="video"
        sx={{ rounded: "md" }}
      />
    </Figure>
  ),
};

export const Default: Story = {
  render: () => (
    <Figure sx={{ maxWidth: "sm" }}>
      <Image src={sampleSrc} alt="Sin pie" fullWidth aspectRatio="photo" />
    </Figure>
  ),
};
