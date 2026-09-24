import type { Meta, StoryObj } from "@storybook/react";
import { BrandView } from "./BrandView";
import {
  brandDetailFull,
  listArticles,
  listMotos,
  requireCompanyByName,
} from "@moto125/ui-fixtures/loaders";
import {
  companyNameControl,
  fixtureDefaults,
} from "../../../../../__stories__/fixtureControls";

type StoryArgs = { companyName: string };

const meta: Meta<StoryArgs> = {
  title: "Moto125/Organisms/Brand/BrandView",
  parameters: { layout: "fullscreen" },
  args: { companyName: fixtureDefaults.companyName ?? brandDetailFull.name },
  argTypes: { companyName: companyNameControl() },
};
export default meta;

export const FromMirror: StoryObj<StoryArgs> = {
  render: ({ companyName }) => {
    const company = requireCompanyByName(companyName);
    const motos = listMotos({ companyName: company.name });
    const related = listArticles({ withCover: true, limit: 8 });
    return (
      <BrandView
        company={company}
        motos={motos}
        relatedArticles={related}
        breadcrumbs={[
          { label: "Inicio", href: "/" },
          { label: "Marcas", href: "/marcas" },
          { label: company.name },
        ]}
      />
    );
  },
};
