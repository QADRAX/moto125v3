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
};
export default meta;

type Story = StoryObj<typeof Card>;

const sampleSrc =
  "https://moto125storage.blob.core.windows.net/strapi/assets/f024_65a1d1c947.jpg";

export const FeaturedMedia: Story = {
  render: () => (
    <Card variant="elevated" className="max-w-sm overflow-hidden">
      <CardActionArea href="/moto/ejemplo">
        <CardMedia>
          <Image src={sampleSrc} alt="Moto de ejemplo" fullWidth aspectRatio="16/9" fit="cover" />
          <CardOverlay gradient="linear-gradient(transparent, rgba(0,0,0,.6))" />
          <CardContent overlay>
            <Heading level={3} className="text-white">
              Zontes 125V
            </Heading>
            <Text variant="caption" className="text-white/90">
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
    <Card className="max-w-sm p-4 border border-[var(--color-border)]">
      <Text>Flat card with padding via children.</Text>
    </Card>
  ),
};
