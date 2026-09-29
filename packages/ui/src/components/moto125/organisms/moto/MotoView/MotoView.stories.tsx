import type { Meta, StoryObj } from "@storybook/react";
import { MotoView } from "./MotoView";
import {
  listArticles,
  requireMotoByFixtureKey,
} from "@moto125/ui-fixtures/loaders";
import {
  fixtureDefaults,
  motoKeyControl,
} from "../../../../../__stories__/fixtureControls";
import { slugify } from "../../../../../utils/slugify.js";
import { buildMotoDetailTrail } from "../../../../../utils/catalog/taxonomyBreadcrumbs.js";
import { esMessages } from "../../../../../messages/es.js";

type StoryArgs = { motoKey: string };

const meta: Meta<StoryArgs> = {
  title: "Moto125/Organisms/Moto/MotoView",
  parameters: { layout: "fullscreen" },
  args: { motoKey: fixtureDefaults.motoKey },
  argTypes: { motoKey: motoKeyControl() },
};
export default meta;

export const FromMirror: StoryObj<StoryArgs> = {
  render: ({ motoKey }) => {
    const moto = requireMotoByFixtureKey(motoKey);
    const company = moto.company?.name;
    return (
      <MotoView
        moto={moto}
        relatedArticles={listArticles({ withCover: true, limit: 6 })}
        breadcrumbs={buildMotoDetailTrail({
          copy: {
            classes: esMessages.motos.classesCrumb,
          },
          className: moto.motoType?.motoClass?.name,
          type: moto.motoType,
          brandName: company,
          brandHref: company ? `/marcas/${slugify(company)}` : undefined,
          motoLabel: moto.fullName ?? moto.modelName,
        })}
      />
    );
  },
};
