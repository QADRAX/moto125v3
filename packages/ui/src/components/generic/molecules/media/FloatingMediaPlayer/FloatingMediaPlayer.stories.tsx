"use client";

import type { Meta, StoryObj } from "@storybook/react";
import { FloatingMediaPlayer } from "./FloatingMediaPlayer";
import { Box } from "../../../atoms/layout/Box/Box";
import { YouTubeEmbed } from "../YouTubeEmbed/YouTubeEmbed";

const meta: Meta<typeof FloatingMediaPlayer> = {
  title: "Generic/Molecules/Media/FloatingMediaPlayer",
  component: FloatingMediaPlayer,
  parameters: { layout: "fullscreen" },
};
export default meta;

type Story = StoryObj<typeof FloatingMediaPlayer>;

export const DockedYouTube: Story = {
  render: () => (
    <Box style={{ minHeight: "100vh" }} p="md">
      <p>Drag, resize, or close the floating player (bottom-left).</p>
      <FloatingMediaPlayer
        storageKey="story:floating-media"
        labels={{
          close: "Cerrar",
          drag: "Mover",
          resize: "Tamaño",
        }}
        media={
          <YouTubeEmbed
            src="https://www.youtube.com/watch?v=dQw4w9WgXcQ"
            title="Demo"
          />
        }
      />
    </Box>
  ),
};
