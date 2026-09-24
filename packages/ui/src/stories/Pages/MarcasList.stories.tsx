import type { Meta, StoryObj } from "@storybook/react";
import { PageShell } from "../_helpers/PageShell";
import { Container } from "../../components/generic/atoms/layout/Container/Container";
import { Heading } from "../../components/generic/atoms/typography/Heading/Heading";
import { Breadcrumbs } from "../../components/generic/molecules/navigation/Breadcrumbs/Breadcrumbs";
import { EntityGrid } from "../../components/generic/molecules/layout/EntityGrid/EntityGrid";
import { CompanyMediaCard } from "../../components/moto125/molecules/media/CompanyMediaCard/CompanyMediaCard";
import { ActiveFilterToggle } from "../../components/generic/molecules/forms/ActiveFilterToggle/ActiveFilterToggle";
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
