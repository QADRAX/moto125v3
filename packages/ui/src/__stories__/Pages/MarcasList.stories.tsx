import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { PageShell } from "../PageShell";
import { Container } from "../../components/generic/atoms/layout/Container/Container";
import { Heading } from "../../components/generic/atoms/typography/Heading/Heading";
import { Breadcrumbs } from "../../components/generic/molecules/navigation/Breadcrumbs/Breadcrumbs";
import { EntityGrid } from "../../components/generic/molecules/layout/EntityGrid/EntityGrid";
import { CompanyMediaCard } from "../../components/moto125/molecules/media/CompanyMediaCard/CompanyMediaCard";
import { ActiveFilterToggle } from "../../components/generic/molecules/forms/ActiveFilterToggle/ActiveFilterToggle";
import { listCompanies } from "@moto125/ui-fixtures/loaders";
import {
  fixtureDefaults,
  fixtureLimitControl,
  fixtureMirrorStats,
} from "../fixtureControls";

type StoryArgs = { limit: number };

const meta: Meta<StoryArgs> = {
  title: "Pages/Marcas",
  parameters: { layout: "fullscreen" },
  args: { limit: fixtureDefaults.limit },
  argTypes: {
    limit: fixtureLimitControl(fixtureMirrorStats.companies),
  },
};
export default meta;

export const MarcasList: StoryObj<StoryArgs> = {
  name: "Listado (/marcas)",
  render: ({ limit }) => {
    const [onlyActive, setOnlyActive] = useState(true);
    const brands = listCompanies({
      activeOnly: onlyActive,
      withImage: true,
      limit,
    });

    return (
      <PageShell>
        <Container>
          <Breadcrumbs items={[{ label: "Marcas" }]} />
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <Heading level={1} className="m-0 text-3xl font-semibold">
              Marcas
            </Heading>
            <ActiveFilterToggle
              checked={onlyActive}
              onChange={setOnlyActive}
              label="Solo activas"
            />
          </div>
          <EntityGrid columns={4}>
            {brands.map((company) => (
              <CompanyMediaCard key={company.documentId} company={company} />
            ))}
          </EntityGrid>
        </Container>
      </PageShell>
    );
  },
};
