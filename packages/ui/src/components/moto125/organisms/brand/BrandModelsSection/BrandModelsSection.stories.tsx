import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import type { MotoCatalogQuery } from "../../../../../utils/catalog/types";
import { BrandModelsSection } from "./BrandModelsSection";
import { brandDetailFull, listMotos } from "@moto125/ui-fixtures/loaders";

const meta: Meta<typeof BrandModelsSection> = {
  title: "Moto125/Organisms/Brand/BrandModelsSection",
  component: BrandModelsSection,
};
export default meta;

function Demo() {
  const [query, setQuery] = React.useState<MotoCatalogQuery>({
    includeActive: true,
    includeHistorical: false,
  });
  return (
    <BrandModelsSection
      id="modelos"
      motos={listMotos({ companyName: brandDetailFull.name })}
      query={query}
      onPatchQuery={(patch) => setQuery((prev) => ({ ...prev, ...patch }))}
    />
  );
}

export const FromMirror: StoryObj<typeof BrandModelsSection> = {
  render: () => <Demo />,
};
