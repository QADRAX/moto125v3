import type { Meta, StoryObj } from "@storybook/react";
import { Heading } from "../../../atoms/typography/Heading/Heading";
import { Text } from "../../../atoms/typography/Text/Text";
import { ScrollImmersiveHero } from "./ScrollImmersiveHero";

const LANDSCAPE =
  "https://placehold.co/1600x900/1a1a1a/f5f5f5/png?text=Landscape+1600x900";
const PORTRAIT =
  "https://placehold.co/900x1600/1a1a1a/f5f5f5/png?text=Portrait+900x1600";

type StoryArgs = {
  src: string;
  alt: string;
  trackVh: number;
  href?: string;
};

const meta: Meta<StoryArgs> = {
  title: "Generic/Molecules/Media/ScrollImmersiveHero",
  parameters: { layout: "fullscreen" },
  args: {
    src: LANDSCAPE,
    alt: "Hero landscape",
    trackVh: 2,
  },
  argTypes: {
    src: { control: "text" },
    trackVh: { control: { type: "range", min: 1.2, max: 3, step: 0.1 } },
  },
};
export default meta;

type Story = StoryObj<StoryArgs>;

function Overlay({ title }: { title: string }) {
  return (
    <>
      <Heading level={1} appearance="hero">
        {title}
      </Heading>
      <Text variant="caption" tone="whiteMuted" mt="sm">
        Scroll = zoom out cover (sin bordes; texto fijo)
      </Text>
    </>
  );
}

export const Landscape: Story = {
  render: (args) => (
    <div>
      <ScrollImmersiveHero
        src={args.src}
        alt={args.alt}
        trackVh={args.trackVh}
      >
        <Overlay title="Hero landscape" />
      </ScrollImmersiveHero>
      <div style={{ padding: 24, minHeight: "40vh" }}>
        <p>Contenido debajo del track.</p>
      </div>
    </div>
  ),
};

export const Portrait: Story = {
  args: {
    src: PORTRAIT,
    alt: "Hero portrait",
  },
  render: (args) => (
    <div>
      <ScrollImmersiveHero
        src={args.src}
        alt={args.alt}
        trackVh={args.trackVh}
      >
        <Overlay title="Hero portrait" />
      </ScrollImmersiveHero>
      <div style={{ padding: 24, minHeight: "40vh" }}>
        <p>Contenido debajo del track.</p>
      </div>
    </div>
  ),
};

export const Linked: Story = {
  args: {
    href: "#articulo",
  },
  render: (args) => (
    <div>
      <ScrollImmersiveHero
        src={args.src}
        alt={args.alt}
        trackVh={args.trackVh}
        href={args.href}
        linkAriaLabel="Abrir artículo"
      >
        <Overlay title="Hero con enlace" />
      </ScrollImmersiveHero>
      <div style={{ padding: 24, minHeight: "40vh" }}>
        <p>Contenido debajo del track.</p>
      </div>
    </div>
  ),
};
