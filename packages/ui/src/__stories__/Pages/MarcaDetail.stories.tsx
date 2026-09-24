import type { Meta, StoryObj } from "@storybook/react";
import { PageShell } from "../PageShell";
import { BrandView } from "../../components/moto125/organisms/brand/BrandView/BrandView";
import {
  brandDetailFull,
  listArticles,
  listMotoTypes,
  listMotos,
  requireCompanyByName,
} from "@moto125/ui-fixtures/loaders";
import {
  companyNameControl,
  fixtureDefaults,
} from "../fixtureControls";

type StoryArgs = { companyName: string };

const meta: Meta<StoryArgs> = {
  title: "Pages/Marcas",
  parameters: { layout: "fullscreen" },
  args: { companyName: fixtureDefaults.companyName ?? brandDetailFull.name },
  argTypes: { companyName: companyNameControl() },
};
export default meta;

export const Detalle: StoryObj<StoryArgs> = {
  name: "Detalle (/marcas/[brand])",
  render: ({ companyName }) => {
    const company = requireCompanyByName(companyName);
    return (
      <PageShell>
        <BrandView
          company={company}
          motos={listMotos({
            companyName: company.name,
            activeOnly: false,
          })}
          motoTypes={listMotoTypes()}
          relatedArticles={listArticles({ withCover: true, limit: 8 })}
          breadcrumbs={[
            { label: "Inicio", href: "/" },
            { label: "Marcas", href: "/marcas" },
            { label: company.name },
          ]}
        />
      </PageShell>
    );
  },
};
