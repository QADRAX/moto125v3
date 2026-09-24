"use client";

import * as React from "react";
import type { Moto, MotoType } from "@moto125/domain-types";
import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { mediaUrl } from "../../../../../utils/mediaUrl.js";
import { slugify } from "../../../../../utils/slugify.js";
import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";
import { mergeSlotProps } from "../../../../../types/slots.js";
import { useSlots } from "../../../../../types/useSlots.js";
import type { BrandMotoSectionsProps } from "./BrandMotoSections.type.js";
import { brandMotoSectionsStyles } from "./BrandMotoSections.styles.js";

type Section = {
  label: string;
  icon?: string;
  href: string;
  items: Moto[];
};

function getTypeLabel(m: Moto, otherLabel: string): string {
  const mt = m.motoType ?? null;
  return (mt?.fullName ?? mt?.name ?? otherLabel).trim();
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
  otherLabel: string,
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
      const label = getTypeLabel(m, otherLabel);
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
  }, [activeOnly, anyActive, list, typeIndex, otherLabel]);

  return { sections, activeOnly, setActiveOnly, anyActive, hasData: sections.length > 0 };
}

/** Brand page moto groups with active filter (BrandMotoList parity). */
export function BrandMotoSections({
  motos,
  motoTypes,
  title,
  defaultActiveOnly = true,
  className,
  sx,
  slots,
  slotProps,
}: BrandMotoSectionsProps) {
  const m = useUiMessages();
  const resolvedTitle = title ?? m.brands.models;
  const { sections, activeOnly, setActiveOnly, anyActive, hasData } =
    useBrandMotoSections(motos, motoTypes, defaultActiveOnly, m.brands.other);

  const slot = useSlots(brandMotoSectionsStyles, {
    slots,
    slotProps,
    className,
    sx,
    extras: {
      section: { style: { scrollMarginTop: 96 } },
    },
  });

  if (!hasData) return null;

  const headerProps = mergeSlotProps(
    {
      children: resolvedTitle,
      action: anyActive ? (
        <slot.filter.Component
          {...slot.filter.props}
          checked={activeOnly}
          onChange={setActiveOnly}
        />
      ) : undefined,
    },
    slot.header.props as Record<string, unknown>,
  );

  return (
    <slot.root.Component {...slot.root.props}>
      <slot.header.Component {...headerProps} />
      <slot.sections.Component {...slot.sections.props}>
        {sections.map((section) => (
          <slot.section.Component key={section.href} {...slot.section.props}>
            <Box sx={{ mb: "xl" }}>
              <slot.sectionHeader.Component
                {...slot.sectionHeader.props}
                icon={section.icon}
                label={section.label}
                count={section.items.length}
                href={section.href}
              />
            </Box>
            <Box
              sx={{
                display: "grid",
                gridCols: 4,
                gap: "lg",
              }}
            >
              {section.items.map((moto) => (
                <Box key={moto.documentId} sx={{ hoverScale: "subtle" }}>
                  <slot.card.Component {...slot.card.props} moto={moto} />
                </Box>
              ))}
            </Box>
          </slot.section.Component>
        ))}
      </slot.sections.Component>
    </slot.root.Component>
  );
}
