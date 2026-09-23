import type { Meta, StoryObj } from "@storybook/react";
import { PageShell } from "../_helpers/PageShell";
import { Container } from "../../components/generic/atoms/Container/Container";
import { Heading } from "../../components/generic/atoms/Heading/Heading";
import { Breadcrumbs } from "../../components/generic/molecules/Breadcrumbs/Breadcrumbs";
import { EntityGrid } from "../../components/generic/organisms/EntityGrid/EntityGrid";
import { CompanyMediaCard } from "../../components/moto125/organisms/CompanyMediaCard/CompanyMediaCard";
import { ActiveFilterToggle } from "../../components/generic/molecules/ActiveFilterToggle/ActiveFilterToggle";
import { brandsGridSample } from "../../fixtures/loaders";
import { useState } from "react";

const meta: Meta = {
  title: "Pages/Marcas",
  parameters: { layout: "fullscreen" },
};
export default meta;

export const MarcasList: StoryObj = {
  name: "Listado (/marcas)",
  render: () => {
    const [onlyActive, setOnlyActive] = useState(true);
    const brands = onlyActive
      ? brandsGridSample.filter((b) => b.active !== false)
      : brandsGridSample;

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
