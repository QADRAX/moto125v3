import type { Meta, StoryObj } from "@storybook/react";
import { PageShell } from "../PageShell";
import { HomeView } from "../../components/moto125/organisms/home/HomeView/HomeView";
import { buildHomeProps } from "../buildHomeProps";
import {
  articleSlugControl,
  fixtureDefaults,
  fixtureLimitControl,
  fixtureMirrorStats,
} from "../fixtureControls";

type StoryArgs = {
  heroSlug: string;
  sectionLimit: number;
};

const meta: Meta<StoryArgs> = {
  title: "Pages/Home",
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

export const Home: StoryObj<StoryArgs> = {
  name: "Home (/)",
  render: ({ heroSlug, sectionLimit }) => (
    <PageShell>
      <HomeView {...buildHomeProps(heroSlug, sectionLimit)} />
    </PageShell>
  ),
};
