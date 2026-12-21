"use client";

import {
  useUi,
  useUiMessages,
} from "../../../../../contexts/UiProvider/UiProvider.js";
import { modelCount } from "../HomeTypes/HomeTypes.utils.js";
import { LogoBox } from "../../../../shared/atoms/media/LogoBox/LogoBox.js";
import { SnapGrid } from "../../../../shared/atoms/layout/SnapGrid/SnapGrid.js";
import { HomeLinkTile } from "../../../molecules/home/HomeLinkTile/HomeLinkTile.js";
import { HomeSection } from "../HomeSection/HomeSection.js";
import type { HomeBrandsProps } from "./HomeBrands.type.js";
import { brandHref } from "./HomeBrands.utils.js";

/** Every brand with models on sale: its page, its models and its articles. */
export function HomeBrands({ brands }: HomeBrandsProps) {
  const { home, compare } = useUiMessages();
  const { Link } = useUi();
  const m = home.brands;

  return (
    <HomeSection
      title={m.title}
      description={m.description}
      more={{ href: "/marcas", label: m.more }}
    >
      <SnapGrid cell="tile">
        {brands.map((item) => (
          <HomeLinkTile
            key={item.slug}
            href={brandHref(item)}
            picture={
              <LogoBox
                name={item.brand}
                src={item.brandLogo}
                box={item.brandLogoBox}
                size="lg"
                centered
              />
            }
            caption={modelCount(item.count, compare.picker)}
            Link={Link}
          />
        ))}
      </SnapGrid>
    </HomeSection>
  );
}
