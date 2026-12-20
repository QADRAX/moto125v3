import type { Meta, StoryObj } from "@storybook/react";
import { ShowcaseRow } from "./ShowcaseRow";

const column = (name: string) => ({
  current: 0,
  slides: [
    {
      id: name,
      name,
      caption: "3.499 €",
      src: "https://placehold.co/800x500/transparent/111111/png?text=Moto",
    },
  ],
});

const meta: Meta<typeof ShowcaseRow> = {
  title: "Shared/Atoms/Media/ShowcaseRow",
  component: ShowcaseRow,
  args: {
    mark: "VS",
    columns: ["Sérac R 125", "Volta City", "Norte 125", "Sérac N"].map(column),
  },
};
export default meta;

export const Default: StoryObj<typeof ShowcaseRow> = {};
