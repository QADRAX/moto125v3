import type { Meta, StoryObj } from "@storybook/react";
import { PageShell } from "../PageShell";
import { MotoView } from "../../components/moto125/organisms/moto/MotoView/MotoView";
import {
  listArticles,
  requireMotoByFixtureKey,
} from "@moto125/ui-fixtures/loaders";
import { fixtureDefaults, motoKeyControl } from "../fixtureControls";
import { slugify } from "../../utils/slugify";

type StoryArgs = { motoKey: string };

const meta: Meta<StoryArgs> = {
  title: "Pages/Motos",
  parameters: { layout: "fullscreen" },
  args: { motoKey: fixtureDefaults.motoKey },
  argTypes: { motoKey: motoKeyControl() },
};
export default meta;

export const Ficha: StoryObj<StoryArgs> = {
  name: "Ficha (/moto/[id])",
  render: ({ motoKey }) => {
    const moto = requireMotoByFixtureKey(motoKey);
    const company = moto.company?.name;
    return (
      <PageShell>
        <MotoView
          moto={moto}
          relatedArticles={listArticles({ withCover: true, limit: 6 })}
          breadcrumbs={[
            { label: "Inicio", href: "/" },
            { label: "Motos", href: "/motos" },
            ...(company
              ? [{ label: company, href: `/marcas/${slugify(company)}` }]
              : []),
            { label: moto.fullName ?? moto.modelName },
          ]}
        />
      </PageShell>
    );
  },
};
