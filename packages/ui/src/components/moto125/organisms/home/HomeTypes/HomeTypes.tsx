"use client";

import {
  useUi,
  useUiMessages,
} from "../../../../../contexts/UiProvider/UiProvider.js";
import { SnapGrid } from "../../../../shared/atoms/layout/SnapGrid/SnapGrid.js";
import { CompareTypeMark } from "../../../molecules/compare/CompareTypeMark/CompareTypeMark.js";
import { HomeLinkTile } from "../../../molecules/home/HomeLinkTile/HomeLinkTile.js";
import { HomeSection } from "../HomeSection/HomeSection.js";
import type { HomeTypesProps } from "./HomeTypes.type.js";
import { modelCount, typeFrom } from "./HomeTypes.utils.js";

/** Ways into the catalog, by type of moto. */
export function HomeTypes({ types }: HomeTypesProps) {
  const messages = useUiMessages();
  const { Link } = useUi();
  const m = messages.home.types;

  return (
    <HomeSection
      title={m.title}
      description={m.description}
      more={{ href: "/motos", label: m.more }}
    >
      <SnapGrid cell="tile">
        {types.map((summary) => (
          <HomeLinkTile
            key={summary.type.slug}
            href={summary.href}
            picture={<CompareTypeMark type={summary.type} size="md" />}
            title={summary.type.name}
            caption={modelCount(summary.count, messages.compare.picker)}
            detail={typeFrom(summary, messages)}
            Link={Link}
          />
        ))}
      </SnapGrid>
    </HomeSection>
  );
}
