import type { Meta, StoryObj } from "@storybook/react";
import { LinkTile } from "../../surfaces/LinkTile/LinkTile";
import { SnapGrid } from "./SnapGrid";

const meta: Meta<typeof SnapGrid> = {
  title: "Shared/Atoms/Layout/SnapGrid",
  component: SnapGrid,
  args: {
    cell: "tile",
    children: Array.from({ length: 8 }, (_, i) => (
      <LinkTile key={i} href="#">
        Celda {i + 1}
      </LinkTile>
    )),
  },
};
export default meta;

export const Default: StoryObj<typeof SnapGrid> = {};
