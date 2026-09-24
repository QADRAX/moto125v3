import type { Meta, StoryObj } from "@storybook/react";
import * as React from "react";
import {
  pickRandomArticleBodyImage,
  type ArticleBodyImage,
} from "@moto125/ui-fixtures/loaders";
import { ZoomableImage } from "./ZoomableImage";
import { Stack } from "../../../atoms/layout/Stack/Stack";
import { Button } from "../../../atoms/actions/Button/Button";
import { Text } from "../../../atoms/typography/Text/Text";

const FALLBACK: ArticleBodyImage = {
  src: "https://moto125storage.blob.core.windows.net/moto125/images/stories/comparativas/3Kymco/3Kymco-Accion-01.jpg",
  alt: "Fallback",
  articleSlug: "demo",
  articleTitle: "Demo",
};

const meta: Meta<typeof ZoomableImage> = {
  title: "Generic/Molecules/Media/ZoomableImage",
  component: ZoomableImage,
};
export default meta;

type Story = StoryObj<typeof ZoomableImage>;

export const Default: Story = {
  args: {
    src: FALLBACK.src,
    alt: FALLBACK.alt,
    priority: true,
  },
};

export const RevealForceReload: Story = {
  name: "Reveal + aspect (random body)",
  parameters: {
    docs: {
      description: {
        story: `Sin remount: fade-out → skeleton hold → resize + fade-in.`,
      },
    },
  },
  render: function ZoomableRevealStory() {
    const [current, setCurrent] = React.useState<ArticleBodyImage>(
      () => pickRandomArticleBodyImage() ?? FALLBACK,
    );

    return (
      <Stack
        gap="sm"
        sx={{ maxWidth: "prose", width: "full", mx: "auto", p: "md" }}
      >
        <Text>
          Pulsa el botón (justo encima de la imagen). Fade-out → hold → resize +
          fade-in.
        </Text>
        <Button
          type="button"
          onClick={() => {
            setCurrent(pickRandomArticleBodyImage(current.src) ?? FALLBACK);
          }}
        >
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
