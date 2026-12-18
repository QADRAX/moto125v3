import type { Meta, StoryObj } from "@storybook/react";
import { HomeView } from "./HomeView";
import { buildHomeProps } from "../../../../../__stories__/buildHomeProps";
import {
  articleSlugControl,
  fixtureDefaults,
  fixtureLimitControl,
  fixtureMirrorStats,
} from "../../../../../__stories__/fixtureControls";

type StoryArgs = {
  heroSlug: string;
  sectionLimit: number;
};

const meta: Meta<StoryArgs> = {
  title: "Moto125/Organisms/Home/HomeView",
  parameters: { layout: "fullscreen" },
  args: {
    heroSlug: fixtureDefaults.articleSlug,
    sectionLimit: Math.min(10, fixtureMirrorStats.articles),
  },
  argTypes: {
    heroSlug: articleSlugControl({ withCover: true }),
    sectionLimit: fixtureLimitControl(fixtureMirrorStats.articles),
  },
};
export default meta;

export const FromMirror: StoryObj<StoryArgs> = {
  render: ({ heroSlug, sectionLimit }) => (
    <HomeView {...buildHomeProps(heroSlug, sectionLimit)} />
  ),
};
