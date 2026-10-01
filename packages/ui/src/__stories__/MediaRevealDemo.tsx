"use client";

import * as React from "react";
import {
  listArticleBodyImages,
  pickRandomArticleBodyImage,
  type ArticleBodyImage,
} from "@moto125/ui-fixtures/loaders";
import { Box } from "../components/generic/atoms/layout/Box/Box";
import { Container } from "../components/generic/atoms/layout/Container/Container";
import { Stack } from "../components/generic/atoms/layout/Stack/Stack";
import { Image } from "../components/generic/atoms/media/Image/Image";
import { Button } from "../components/generic/atoms/actions/Button/Button";
import { Heading } from "../components/generic/atoms/typography/Heading/Heading";
import { Text } from "../components/generic/atoms/typography/Text/Text";
import { Card } from "../components/generic/atoms/surfaces/Card/Card";
import { CardMedia } from "../components/generic/atoms/surfaces/CardMedia/CardMedia";
import { CardContent } from "../components/generic/atoms/surfaces/CardContent/CardContent";
import { ZoomableImage } from "../components/generic/molecules/media/ZoomableImage/ZoomableImage";
import { EntityGrid } from "../components/generic/molecules/layout/EntityGrid/EntityGrid";
import { useMediaBoxReveal } from "../utils/useMediaBoxReveal";

const FALLBACK: ArticleBodyImage = {
  src: "https://moto125storage.blob.core.windows.net/moto125/images/stories/comparativas/3Kymco/3Kymco-Accion-01.jpg",
  alt: "Fallback",
  articleSlug: "demo",
  articleTitle: "Demo",
};

const BODY_POOL = listArticleBodyImages();

const FORCED_A =
  "https://placehold.co/1200x600/1a1a1a/f5f5f5/png?text=Landscape+1200x600";
const FORCED_B =
  "https://placehold.co/600x1200/1a1a1a/f5f5f5/png?text=Portrait+600x1200";

function DemoBlock({
  title,
  caption,
  action,
  children,
}: {
  title: string;
  caption?: string;
  action: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <Stack gap="sm" sx={{ maxWidth: "prose", width: "full" }}>
      <Heading level={2}>{title}</Heading>
      {caption ? <Text variant="caption">{caption}</Text> : null}
      <Box>{action}</Box>
      {children}
    </Stack>
  );
}

/** Hook-only morph (extreme aspect swap). */
function ForcedHookDemo() {
  const hostRef = React.useRef<HTMLDivElement | null>(null);
  const [src, setSrc] = React.useState(FORCED_A);
  const { displaySrc, frameStyle, imageStyle, skeletonStyle, box } =
    useMediaBoxReveal(src, hostRef, { priority: true });

  return (
    <DemoBlock
      title="1 · Hook directo (landscape ↔ portrait)"
      caption={
        box
          ? `caja ${box.width}×${box.height} — useMediaBoxReveal`
          : "midiendo…"
      }
      action={
        <Button
          type="button"
          onClick={() => setSrc((s) => (s === FORCED_A ? FORCED_B : FORCED_A))}
        >
          Alternar landscape / portrait
        </Button>
      }
    >
      <div ref={hostRef} style={{ width: "100%" }}>
        <div
          className="ui-media-box"
          style={{
            ...frameStyle,
            margin: "0 auto",
            position: "relative",
            overflow: "hidden",
            background: "rgba(0,0,0,0.04)",
          }}
        >
          <div
            aria-hidden
            className="ui-media-skeleton ui-media-fade"
            style={{ position: "absolute", inset: 0, ...skeletonStyle }}
          />
          <img
            src={displaySrc}
            alt="Forced size demo"
            className="ui-media-fade"
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              ...imageStyle,
            }}
          />
        </div>
      </div>
    </DemoBlock>
  );
}

/** Same extreme URLs via ZoomableImage. */
function ForcedZoomableDemo() {
  const [src, setSrc] = React.useState(FORCED_A);

  return (
    <DemoBlock
      title="2 · ZoomableImage (mismos URLs)"
      caption="Misma prop src → mismo motor de morph"
      action={
        <Button
          type="button"
          onClick={() => setSrc((s) => (s === FORCED_A ? FORCED_B : FORCED_A))}
        >
          Alternar landscape / portrait
        </Button>
      }
    >
      <ZoomableImage src={src} alt="Forced size ZoomableImage" priority />
    </DemoBlock>
  );
}

function HeroZoomableDemo() {
  const [hero, setHero] = React.useState<ArticleBodyImage>(
    () => pickRandomArticleBodyImage() ?? FALLBACK,
  );

  return (
    <DemoBlock
      title="3 · Hero artículo (ZoomableImage)"
      caption={`${hero.articleTitle} — ${hero.alt}`}
      action={
        <Button
          type="button"
          onClick={() =>
            setHero(pickRandomArticleBodyImage(hero.src) ?? FALLBACK)
          }
        >
          Siguiente random
        </Button>
      }
    >
      <ZoomableImage src={hero.src} alt={hero.alt} priority />
    </DemoBlock>
  );
}

function CardsDemo() {
  const [runId, setRunId] = React.useState(() => Date.now());
  const cardSamples = React.useMemo(() => {
    const pool = BODY_POOL.length > 0 ? BODY_POOL : [FALLBACK];
    const start = runId % Math.max(pool.length, 1);
    return [0, 1, 2].map((i) => pool[(start + i) % pool.length]!);
  }, [runId]);

  return (
    <DemoBlock
      title="4 · Cards (Image + aspect fijo)"
      caption="Fade del atom Image dentro de CardMedia"
      action={
        <Button type="button" onClick={() => setRunId(Date.now())}>
          Siguiente random
        </Button>
      }
    >
      <EntityGrid columns={1} columnsMd={3} gap="md">
        {cardSamples.map((item, i) => (
          <Card key={`${runId}-card-${i}`} variant="elevation" rounded="xl">
            <CardMedia aspectRatio="video" skeleton>
              <Image
                src={item.src}
                alt={item.alt}
                fit="cover"
                fullWidth
                boxHeight="full"
              />
            </CardMedia>
            <CardContent>
              <Heading level={3}>{item.alt}</Heading>
              <Text variant="caption">{item.articleTitle}</Text>
            </CardContent>
          </Card>
        ))}
      </EntityGrid>
    </DemoBlock>
  );
}

function BodyZoomablesDemo() {
  const [runId, setRunId] = React.useState(() => Date.now());
  const samples = React.useMemo(() => {
    const pool = BODY_POOL.length > 0 ? BODY_POOL : [FALLBACK];
    const start = runId % Math.max(pool.length, 1);
    return [0, 1, 2].map((i) => pool[(start + i) % pool.length]!);
  }, [runId]);

  return (
    <DemoBlock
      title="5 · Cuerpo artículo (ZoomableImage ×3)"
      caption="Misma instancia por slot; solo cambia src"
      action={
        <Button type="button" onClick={() => setRunId(Date.now())}>
          Siguiente random
        </Button>
      }
    >
      <Stack gap="md">
        {samples.map((item, i) => (
          <ZoomableImage
            key={`stable-zoom-${i}`}
            src={item.src}
            alt={item.alt}
            priority={i === 0}
          />
        ))}
      </Stack>
    </DemoBlock>
  );
}

/**
 * Interactive playground — each block has its control immediately above the media.
 */
export function MediaRevealDemo() {
  return (
    <Container variant="pageComfort">
      <Stack gap="xl" sx={{ py: "lg" }}>
        <Stack gap="sm">
          <Heading level={1} appearance="brand">
            Demo: media reveal
          </Heading>
          <Text>
            Cada bloque tiene su botón encima. Esperado: fade-out → hold
            skeleton → resize + fade-in.
          </Text>
        </Stack>

        <ForcedHookDemo />
        <ForcedZoomableDemo />
        <HeroZoomableDemo />
        <CardsDemo />
        <BodyZoomablesDemo />
      </Stack>
    </Container>
  );
}

/** @deprecated kept for Image.stories imports that still reference bust helpers */
export function bustMediaUrl(
  url: string,
  runId: number,
  index: number,
): string {
  const u = new URL(url);
  u.searchParams.set("revealDemo", String(runId));
  u.searchParams.set("n", String(index));
  return u.toString();
}
