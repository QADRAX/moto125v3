"use client";

import type { Meta, StoryObj } from "@storybook/react";
import { PaginationDock } from "./PaginationDock";
import { Box } from "../../../atoms/layout/Box/Box";
import { Container } from "../../../atoms/layout/Container/Container";
import { Pagination } from "../Pagination/Pagination";

const meta: Meta<typeof PaginationDock> = {
  title: "Generic/Molecules/Navigation/PaginationDock",
  component: PaginationDock,
  parameters: { layout: "fullscreen" },
};
export default meta;

type Story = StoryObj<typeof PaginationDock>;

export const Default: Story = {
  render: () => (
    <Box>
      <Container variant="main" style={{ minHeight: "140vh" }} p="md">
        <p>Scroll — dock sticks at the bottom with shell width.</p>
      </Container>
      <PaginationDock summary="Pág. 2/8 · 96 resultados">
        <Pagination page={2} totalPages={8} baseHref="/catalog" />
      </PaginationDock>
      <Box bg="bg" p="xl" style={{ minHeight: "40vh" }}>
        Site footer region — dock releases without layout jump.
      </Box>
    </Box>
  ),
};
