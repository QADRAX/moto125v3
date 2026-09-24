import type { Meta, StoryObj } from "@storybook/react";
import { Pagination } from "./Pagination";

const meta: Meta<typeof Pagination> = {
  title: "Generic/Molecules/Navigation/Pagination",
  component: Pagination,
  args: { baseHref: "/articulos", page: 3, totalPages: 12 },
};
export default meta;

export const Default: StoryObj<typeof Pagination> = {};
