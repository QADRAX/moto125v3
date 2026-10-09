import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { ExclusiveOpenProvider } from "../../../../../hooks/useExclusiveOpen.js";
import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { ArticleOutlineMenu } from "./ArticleOutlineMenu.js";

const meta: Meta<typeof ArticleOutlineMenu> = {
  title: "Moto125/Molecules/Article/ArticleOutlineMenu",
  component: ArticleOutlineMenu,
  parameters: { layout: "centered" },
};
export default meta;

type Story = StoryObj<typeof ArticleOutlineMenu>;

const MANY_ITEMS = [
  {
    id: "article-start",
    label: "Introducción",
    level: 0,
    kind: "root" as const,
  },
  { id: "h1-a", label: "Capítulo uno", level: 1, kind: "section" as const },
  { id: "h2-a", label: "Sección A", level: 2, kind: "section" as const },
  { id: "h3-a", label: "Detalle A1", level: 3, kind: "section" as const },
  { id: "h4-a", label: "Nota A1a", level: 4, kind: "section" as const },
  { id: "h2-b", label: "Sección B", level: 2, kind: "section" as const },
  { id: "h1-b", label: "Capítulo dos", level: 1, kind: "section" as const },
  {
    id: "article-prestaciones",
    label: "Prestaciones",
    level: 1,
    kind: "section" as const,
  },
  {
    id: "article-pros-cons",
    label: "Pros y Contras",
    level: 1,
    kind: "section" as const,
  },
  {
    id: "article-video",
    label: "Vídeo de Youtube",
    level: 1,
    kind: "section" as const,
  },
  ...Array.from({ length: 12 }, (_, i) => ({
    id: `extra-${i}`,
    label: `Punto extra ${i + 1}`,
    level: (i % 3) + 1,
    kind: "section" as const,
  })),
];

export const Default: Story = {
  render: () => {
    const [activeId, setActiveId] = useState<string | null>("article-start");
    return (
      <ExclusiveOpenProvider>
        <Box>
          <ArticleOutlineMenu
            label="Índice"
            activeId={activeId}
            activeIndex={Math.max(
              0,
              MANY_ITEMS.findIndex((item) => item.id === activeId),
            )}
            onSelect={setActiveId}
            items={MANY_ITEMS}
          />
        </Box>
      </ExclusiveOpenProvider>
    );
  },
};
