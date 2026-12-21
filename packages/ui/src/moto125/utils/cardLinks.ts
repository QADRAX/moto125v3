import { formatMessage } from "../../messages/merge.js";
import type { UiMessages } from "../../messages/types.js";
import type { StampLinkOwnProps } from "../../components/shared/atoms/actions/StampLink/StampLink.type.js";
import type { CatalogTests } from "../../utils/catalog/catalogLinks.js";

type Labels = UiMessages["catalog"]["cardLinks"];

/** Seal of a tested moto, leading to its test. */
export type CardStamp = Omit<StampLinkOwnProps, "component">;

/** "Probada" seal when we tested the moto. */
export function motoTestStamp(
  moto: { moto125Id?: string | null },
  name: string,
  tests: CatalogTests,
  m: Labels,
): CardStamp | undefined {
  const slug = moto.moto125Id ? tests[moto.moto125Id] : undefined;
  if (!slug) return undefined;
  return {
    href: `/${slug}`,
    label: m.tested,
    ariaLabel: formatMessage(m.readTest, { name }),
  };
}
