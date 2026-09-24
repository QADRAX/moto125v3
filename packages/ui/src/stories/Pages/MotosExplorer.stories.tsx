import type { Meta, StoryObj } from "@storybook/react";
import { PageShell } from "../_helpers/PageShell";
import { Container } from "../../components/generic/atoms/layout/Container/Container";
import { Heading } from "../../components/generic/atoms/typography/Heading/Heading";
import { Breadcrumbs } from "../../components/generic/molecules/navigation/Breadcrumbs/Breadcrumbs";
import { EntityGrid } from "../../components/generic/molecules/layout/EntityGrid/EntityGrid";
import { Anchor } from "../../components/generic/atoms/actions/Anchor/Anchor";
import { Text } from "../../components/generic/atoms/typography/Text/Text";
import { MotoMediaCard } from "../../components/moto125/molecules/media/MotoMediaCard/MotoMediaCard";
import { motosGridSample } from "../../fixtures/loaders";

const meta: Meta = {
  title: "Pages/Motos",
  parameters: { layout: "fullscreen" },
};
export default meta;

const classes = [
  { name: "Scooter", href: "/motos/scooter", count: 120 },
  { name: "Naked", href: "/motos/naked", count: 45 },
  { name: "Trail", href: "/motos/trail", count: 38 },
  { name: "Sport", href: "/motos/sport", count: 22 },
];

export const MotosClasses: StoryObj = {
  name: "Clases (/motos)",
  render: () => (
    <PageShell>
      <Container>
        <Breadcrumbs items={[{ label: "Motos" }]} />
        <Heading level={1} className="mb-6 text-3xl font-semibold">
          Selecciona la clase de moto
        </Heading>
        <EntityGrid columns={2}>
          {classes.map((cls) => (
            <Anchor
              key={cls.href}
              href={cls.href}
              className="block border border-[var(--color-border)] bg-[var(--color-surface)] p-6 hover:border-[var(--color-primary)] transition no-underline text-inherit"
            >
              <Heading level={2} className="m-0 text-xl font-heading uppercase">
                {cls.name}
              </Heading>
              <Text variant="muted" className="m-0 mt-2 text-sm">
                {cls.count} modelos
              </Text>
            </Anchor>
          ))}
        </EntityGrid>
      </Container>
    </PageShell>
  ),
};

export const MotosExplorer: StoryObj = {
  name: "Explorador (grid de motos)",
  render: () => (
    <PageShell>
      <Container>
        <Breadcrumbs
          items={[
            { label: "Motos", href: "/motos" },
            { label: "Scooter" },
          ]}
        />
        <Heading level={1} className="mb-6 text-3xl font-semibold">
          Scooter 125
        </Heading>
        <EntityGrid columns={3}>
          {motosGridSample.map((moto) => (
            <MotoMediaCard key={moto.documentId} moto={moto} />
          ))}
        </EntityGrid>
      </Container>
    </PageShell>
  ),
};
