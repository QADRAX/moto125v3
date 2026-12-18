import type { Meta, StoryObj } from "@storybook/react";
import { Figure } from "./Figure";
import { Image } from "../../media/Image/Image";

const meta: Meta<typeof Figure> = {
  title: "Shared/Atoms/Layout/Figure",
  component: Figure,
};
export default meta;

type Story = StoryObj<typeof Figure>;

const sampleSrc =
  "https://placehold.co/1200x800/e5e5e5/1a1a1a/png";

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
