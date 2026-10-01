import type { Meta, StoryObj } from "@storybook/react";
import { Breadcrumbs } from "./Breadcrumbs";
import { BrowseLayout } from "../../../../moto125/organisms/browse/BrowseLayout/BrowseLayout";
import { SortMenu } from "../../../../moto125/molecules/catalog/SortMenu/SortMenu";
import { ViewMenu } from "../../../../moto125/molecules/catalog/ViewMenu/ViewMenu";

const meta: Meta<typeof Breadcrumbs> = {
  title: "Generic/Molecules/Navigation/Breadcrumbs",
  component: Breadcrumbs,
};
export default meta;

type Story = StoryObj<typeof Breadcrumbs>;

const LONG_ARTICLE = {
  label:
    "Prueba Trail Enduro Yamaha WR125R — ¿la mejor 125 de doble propósito?",
};

export const Default: Story = {
  args: {
    items: [{ label: "Marcas", href: "/marcas" }, { label: "SYM" }],
  },
  decorators: [
    (Story) => (
      <div className="p-6">
        <Story />
      </div>
    ),
  ],
};

export const LongTrailTriggersCompact: Story = {
  name: "Long title → compact two-line",
  args: {
    items: [
      { label: "Artículos", href: "/articulos" },
      { label: "Pruebas", href: "/articulos/tipo/pruebas" },
      LONG_ARTICLE,
    ],
  },
  decorators: [
    (Story) => (
      <div className="mx-auto flex h-14 max-w-[28rem] items-center border border-[var(--color-border)] px-4">
        <div className="min-w-0 flex-1 overflow-hidden" style={{ maxWidth: "50%" }}>
          <Story />
        </div>
        <div className="ml-auto shrink-0 text-xs font-heading uppercase opacity-80">
          Ordenar · Vista
        </div>
      </div>
    ),
  ],
};

export const ArticleTrailWithDockActions: Story = {
  name: "Article trail + dock actions",
  render: () => (
    <BrowseLayout
      breadcrumbs={[
        { label: "Artículos", href: "/articulos" },
        { label: "Pruebas", href: "/articulos/tipo/pruebas" },
        LONG_ARTICLE,
      ]}
      title={LONG_ARTICLE.label}
      sort={
        <SortMenu
          label="Ordenar"
          value="date-desc"
          options={[
            { value: "date-desc", label: "Fecha" },
            { value: "title-asc", label: "Título" },
          ]}
          onChange={() => undefined}
        />
      }
      view={
        <ViewMenu
          label="Vista"
          value="grid-3"
          defaultValue="grid-3"
          options={[
            { value: "list", label: "Lista", icon: "list" },
            { value: "grid-3", label: "Media", icon: "grid-3" },
          ]}
          onChange={() => undefined}
        />
      }
    >
      <p className="p-6 opacity-60">
        Narrow the canvas until the title would ellipsize — the rail crossfades
        to a two-line compact view (ancestors · title) without changing dock
        height.
      </p>
    </BrowseLayout>
  ),
  parameters: { layout: "fullscreen" },
};
