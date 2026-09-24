import type { Meta, StoryObj } from "@storybook/react";
import { TransitionProofDemo } from "../TransitionProofDemo";
import { MediaRevealDemo } from "../MediaRevealDemo";

const meta: Meta = {
  title: "Pages/MediaReveal",
  parameters: {
    layout: "fullscreen",
  },
};
export default meta;

type Story = StoryObj;

/** Diagnose: plain CSS width/height/opacity using media reveal tokens. */
export const CssTransitionProof: Story = {
  name: "0 — CSS sanity (tokens)",
  parameters: { layout: "padded" },
  render: () => <TransitionProofDemo />,
};

export const PageDemo: Story = {
  name: "Demo página",
  parameters: { layout: "padded" },
  render: () => <MediaRevealDemo />,
};
