import type { Moto, MotoType } from "@moto125/domain-types";
import { mediaUrl } from "../../../../../utils/mediaUrl.js";
import { slugify } from "../../../../../utils/slugify.js";

export type BrandMotoSectionData = {
  label: string;
  icon?: string;
  href: string;
  items: Moto[];
};

export function getTypeLabel(m: Moto): string {
  const mt = m.motoType ?? null;
  return (mt?.fullName ?? mt?.name ?? "Otros").trim();
}

export function buildMotoTypeIndex(motoTypes?: MotoType[] | null) {
  const map = new Map<string, MotoType>();
  for (const t of motoTypes ?? []) {
    if (t?.documentId) map.set(t.documentId, t);
  }
  return map;
}

export function groupMotosByType(
  filtered: Moto[],
  typeIndex: Map<string, MotoType>,
): BrandMotoSectionData[] {
  const groupsMap = new Map<string, BrandMotoSectionData>();
  for (const m of filtered) {
    const typeId = m.motoType?.documentId ?? "__otros__";
    const label = getTypeLabel(m);
    const t = typeIndex.get(typeId);
    const cls = t?.motoClass?.name ?? m.motoType?.motoClass?.name;
    const tname =
      t?.name ?? t?.fullName ?? m.motoType?.name ?? m.motoType?.fullName;
    if (!cls || !tname) continue;

    const href = `/motos/${slugify(cls)}/${slugify(tname)}`;
    const iconUrl = t?.image?.url ?? m.motoType?.image?.url ?? undefined;
    const icon = iconUrl ? (mediaUrl(iconUrl) ?? undefined) : undefined;

    const existing = groupsMap.get(typeId);
    if (existing) {
      existing.items.push(m);
      if (!existing.icon && icon) existing.icon = icon;
    } else {
      groupsMap.set(typeId, { label, icon, href, items: [m] });
    }
  }

  return Array.from(groupsMap.values())
    .filter((s) => s.items.length > 0)
    .sort((a, b) =>
      a.label.localeCompare(b.label, "es", { sensitivity: "base" }),
    );
}
