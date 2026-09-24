import type { Meta, StoryObj } from "@storybook/react";
import * as React from "react";
import {
  pickRandomArticleBodyImage,
  type ArticleBodyImage,
} from "@moto125/ui-fixtures/loaders";
import { Image } from "./Image";
import { Box } from "../../layout/Box/Box";
import { Stack } from "../../layout/Stack/Stack";
import { Button } from "../../actions/Button/Button";
import { Text } from "../../typography/Text/Text";
import { ZoomableImage } from "../../../molecules/media/ZoomableImage/ZoomableImage";

const FALLBACK: ArticleBodyImage = {
  src: "https://moto125storage.blob.core.windows.net/moto125/images/stories/comparativas/3Kymco/3Kymco-Accion-01.jpg",
  alt: "Fallback",
  articleSlug: "demo",
  articleTitle: "Demo",
};

const meta: Meta<typeof Image> = {
  title: "Generic/Atoms/Media/Image",
  component: Image,
  args: {
    src: FALLBACK.src,
    alt: FALLBACK.alt,
    fit: "cover",
    aspectRatio: "video",
    fullWidth: true,
    reveal: true,
  },
  argTypes: {
    fit: { control: "select", options: ["cover", "contain", "fill", "none"] },
    aspectRatio: {
      control: "select",
      options: ["video", "photo", "square", "auto"],
    },
    fullWidth: { control: "boolean" },
    reveal: { control: "boolean" },
  },
};
export default meta;

type Story = StoryObj<typeof Image>;

export const Cover: Story = {
  render: (args) => (
    <Box sx={{ maxWidth: "md", width: "full" }} className="ui-media-skeleton">
      <Image {...args} />
    </Box>
  ),
};

/**
 * Random markdown images from article bodies (not covers) so aspect ratios vary.
 * Same ZoomableImage instance: fade-out at previous size → resize → fade-in.
 */
export const RevealForceReload: Story = {
  name: "Reveal (random body + aspect)",
  parameters: {
    docs: {
      description: {
        story: `Cada «Siguiente» cambia el src sin remount. Fade-out en el tamaño anterior → resize al nuevo → fade-in.`,
      },
    },
  },
  render: function RevealForceReloadStory() {
    const [current, setCurrent] = React.useState<ArticleBodyImage>(
      () => pickRandomArticleBodyImage() ?? FALLBACK,
    );

    const next = () => {
      setCurrent(pickRandomArticleBodyImage(current.src) ?? FALLBACK);
    };

    return (
      <Stack
        gap="sm"
        sx={{ maxWidth: "prose", width: "full", mx: "auto", p: "md" }}
      >
        <Text>
          Imágenes del <strong>cuerpo</strong> de artículos. Botón justo encima:
          fade-out → hold → resize + fade-in.
        </Text>
        <Button type="button" onClick={next}>
          Siguiente imagen random
        </Button>
        <Text variant="caption">
          {current.articleTitle} — {current.alt}
        </Text>
        <ZoomableImage src={current.src} alt={current.alt} priority />
      </Stack>
    );
  },
};
