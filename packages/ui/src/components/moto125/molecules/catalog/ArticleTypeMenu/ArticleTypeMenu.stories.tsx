"use client";

import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { ArticleTypeMenu } from "./ArticleTypeMenu";

const meta: Meta<typeof ArticleTypeMenu> = {
  title: "Moto125/Molecules/Catalog/ArticleTypeMenu",
  component: ArticleTypeMenu,
};
export default meta;

type Story = StoryObj<typeof ArticleTypeMenu>;

const OPTIONS = [
  { value: "all", label: "Todos los artículos" },
  { value: "pruebas", label: "Pruebas" },
  { value: "actualidad", label: "Actualidad" },
  { value: "iniciacion", label: "Iniciación" },
];

export const Default: Story = {
  render: () => {
    const [value, setValue] = useState("all");
    return (
      <ArticleTypeMenu
        label="Tipo"
        value={value}
        options={OPTIONS}
        onChange={setValue}
      />
    );
  },
};
