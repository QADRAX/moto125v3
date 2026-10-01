import type { Meta, StoryObj } from "@storybook/react";
import { Card } from "./Card";
import { CardActionArea } from "../CardActionArea/CardActionArea";
import { CardMedia } from "../CardMedia/CardMedia";
import { CardContent } from "../CardContent/CardContent";
import { CardOverlay } from "../CardOverlay/CardOverlay";
import { Image } from "../../media/Image/Image";
import { Heading } from "../../typography/Heading/Heading";
import { Text } from "../../typography/Text/Text";

const meta: Meta<typeof Card> = {
  title: "Generic/Atoms/Surfaces/Card",
  component: Card,
  args: {
    variant: "flat",
  },
  argTypes: {
    variant: { control: "select", options: ["flat", "elevation", "outlined"] },
  },
};
export default meta;

type Story = StoryObj<typeof Card>;

const sampleSrc =
  "https://moto125storage.blob.core.windows.net/strapi/assets/f024_65a1d1c947.jpg";

export const FeaturedMedia: Story = {
  render: () => (
    <Card variant="elevation" sx={{ maxWidth: "sm", overflow: "hidden" }}>
      <CardActionArea href="/moto/ejemplo">
        <CardMedia>
          <Image
            src={sampleSrc}
            alt="Moto de ejemplo"
            fullWidth
            aspectRatio="video"
            fit="cover"
          />
          <CardOverlay gradient="linear-gradient(transparent, rgba(0,0,0,.6))" />
          <CardContent overlay>
            <Heading level={3} sx={{ color: "white" }}>
              Zontes 125V
            </Heading>
            <Text variant="caption" sx={{ color: "whiteMuted" }}>
              Ficha y precio
            </Text>
          </CardContent>
        </CardMedia>
      </CardActionArea>
    </Card>
  ),
};

export const Default: Story = {
  render: () => (
    <Card variant="outlined" sx={{ maxWidth: "sm", p: "md" }}>
      <Text>Flat card with padding via sx.</Text>
    </Card>
  ),
};
