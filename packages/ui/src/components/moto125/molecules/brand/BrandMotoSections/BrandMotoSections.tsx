"use client";
import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";

import * as React from "react";
import type { Moto, MotoType } from "@moto125/domain-types";
import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { EntityGrid } from "../../../../generic/molecules/layout/EntityGrid/EntityGrid.js";
import { Stack } from "../../../../generic/atoms/layout/Stack/Stack.js";
import { SectionHeader } from "../../../../generic/molecules/content/SectionHeader/SectionHeader.js";
import { ActiveFilterToggle } from "../../../../generic/molecules/forms/ActiveFilterToggle/ActiveFilterToggle.js";
import { MotoMediaCard } from "../../media/MotoMediaCard/MotoMediaCard.js";
import { SectionTypeHeader } from "../SectionTypeHeader/SectionTypeHeader.js";
import { mediaUrl } from "../../../../../utils/mediaUrl.js";
import { slugify } from "../../../../../utils/slugify.js";
import type { BrandMotoSectionsProps } from "./BrandMotoSections.type.js";

type Section = {
  label: string;
  icon?: string;
  href: string;
  items: Moto[];
};

function getTypeLabel(m: Moto): string {
  const mt = m.motoType ?? null;
  return (mt?.fullName ?? mt?.name ?? "Otros").trim();
}

function buildMotoTypeIndex(motoTypes?: MotoType[] | null) {
  const map = new Map<string, MotoType>();
  for (const t of motoTypes ?? []) {
    if (t?.documentId) map.set(t.documentId, t);
  }
  return map;
}

function sortMotosActiveFirst(a: Moto, b: Moto): number {
  if (a.active !== b.active) return a.active ? -1 : 1;
  return (a.fullName ?? a.modelName).localeCompare(
    b.fullName ?? b.modelName,
    "es",
    { sensitivity: "base" },
  );
}

function useBrandMotoSections(
  motos: Moto[] | null | undefined,
  motoTypes: MotoType[] | null | undefined,
  defaultActiveOnly: boolean,
) {
  const list = React.useMemo(() => (motos ?? []).filter(Boolean), [motos]);
  const [activeOnly, setActiveOnly] = React.useState(defaultActiveOnly);
  const anyActive = React.useMemo(() => list.some((m) => m.active), [list]);
  const typeIndex = React.useMemo(
    () => buildMotoTypeIndex(motoTypes),
    [motoTypes],
  );

  const sections: Section[] = React.useMemo(() => {
    const useActiveFilter = activeOnly && anyActive;
    const filtered = useActiveFilter ? list.filter((m) => m.active) : list;
    if (!filtered.length) return [];

    const groupsMap = new Map<string, Section>();
    for (const m of filtered) {
      const typeId = m.motoType?.documentId ?? "__otros__";
      const label = getTypeLabel(m);
      const t = typeIndex.get(typeId);
      const cls =
        t?.motoClass?.name ?? m.motoType?.motoClass?.name;
      const tname =
        t?.name ?? t?.fullName ?? m.motoType?.name ?? m.motoType?.fullName;
      if (!cls || !tname) continue;

      const href = `/motos/${slugify(cls)}/${slugify(tname)}`;
      const iconUrl = t?.image?.url ?? m.motoType?.image?.url ?? undefined;
      const icon = iconUrl ? mediaUrl(iconUrl) ?? undefined : undefined;

      const existing = groupsMap.get(typeId);
      if (existing) {
        existing.items.push(m);
        if (!existing.icon && icon) existing.icon = icon;
      } else {
        groupsMap.set(typeId, { label, icon, href, items: [m] });
      }
    }

    return Array.from(groupsMap.values())
      .map((s) => ({ ...s, items: s.items.slice().sort(sortMotosActiveFirst) }))
      .filter((s) => s.items.length > 0)
      .sort((a, b) =>
        a.label.localeCompare(b.label, "es", { sensitivity: "base" }),
      );
  }, [activeOnly, anyActive, list, typeIndex]);

  return { sections, activeOnly, setActiveOnly, anyActive, hasData: sections.length > 0 };
}

/** Brand page moto groups with active filter (BrandMotoList parity). */
export function BrandMotoSections({
  motos,
  motoTypes,
  title = "Modelos",
  defaultActiveOnly = true,
  className,
  sx,
}: BrandMotoSectionsProps) {
  const m = useUiMessages();
  const { sections, activeOnly, setActiveOnly, anyActive, hasData } =
    useBrandMotoSections(motos, motoTypes, defaultActiveOnly);

  if (!hasData) return null;

  return (
    <Stack gap="xl" className={className} sx={sx}>
      <SectionHeader
        action={
          anyActive ? (
            <ActiveFilterToggle
              checked={activeOnly}
              onChange={setActiveOnly}
            />
          ) : undefined
        }
      >
        {title}
      </SectionHeader>
      <Stack gap="xl" sx={{ mt: "xl", p: "sm" }}>
        {sections.map((section) => (
          <Box
            component="section"
            key={section.href}
            sx={{ mt: "none" }}
            style={{ scrollMarginTop: 96 }}
          >
            <Box sx={{ mb: "xl" }}>
              <SectionTypeHeader
                icon={section.icon}
                label={section.label}
                count={section.items.length}
                href={section.href}
              />
            </Box>
            <EntityGrid columns={2} columnsMd={3} columnsLg={4} gap="lg">
              {section.items.map((m) => (
                <Box key={m.documentId} sx={{ hoverScale: "subtle" }}>
                  <MotoMediaCard moto={m} />
                </Box>
              ))}
            </EntityGrid>
          </Box>
        ))}
      </Stack>
    </Stack>
  );
}
