"use client";

import * as React from "react";
import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";
import { formatMessage } from "../../../../../messages/merge.js";
import { compareMotoName } from "../../../../../utils/compare/catalog.js";
import { compareRaces } from "../../../../../utils/compare/race.js";
import type { CompareType } from "../../../../../utils/compare/types.js";
import { compareHref } from "../../../../../utils/compare/url.js";
import { SectionNav } from "../../../../shared/molecules/navigation/SectionNav/SectionNav.js";
import { CompareTypeGroups } from "../../../molecules/compare/CompareTypeGroups/CompareTypeGroups.js";
import { BrowseLayout } from "../../browse/BrowseLayout/BrowseLayout.js";
import { CompareFitSection } from "../CompareFitSection/CompareFitSection.js";
import { CompareHome } from "../CompareHome/CompareHome.js";
import { ComparePicker } from "../ComparePicker/ComparePicker.js";
import { CompareRace } from "../CompareRace/CompareRace.js";
import { CompareRoad } from "../CompareRoad/CompareRoad.js";
import { CompareSpecsSection } from "../CompareSpecsSection/CompareSpecsSection.js";
import { CompareStage } from "../CompareStage/CompareStage.js";
import { COMPARE_SECTION_IDS } from "./CompareView.constants.js";
import { compareSections } from "./CompareView.utils.js";
import type { CompareViewProps } from "./CompareView.type.js";

/** `/comparador`: up to four motos face to face. */
export function CompareView({
  motos,
  showcase,
  types = [],
  loadMotos,
}: CompareViewProps) {
  const { compare: m, catalog } = useUiMessages();
  // Stays mounted after closing to animate out; a new `id` starts it afresh.
  const [picker, setPicker] = React.useState<{
    id: number;
    open: boolean;
    type?: CompareType;
  }>({ id: 0, open: false });
  const openPicker = (type?: CompareType) =>
    setPicker(({ id }) => ({ id: id + 1, open: true, type }));
  const races = React.useMemo(() => compareRaces(motos), [motos]);
  const key = motos.map((moto) => moto.id).join("-");
  const title = motos.length
    ? formatMessage(m.titleVersus, {
        names: motos.map(compareMotoName).join(" / "),
      })
    : m.title;

  return (
    <BrowseLayout
      title={title}
      banner={
        motos.length ? undefined : (
          <CompareHome showcase={showcase} onChoose={openPicker} />
        )
      }
      breadcrumbs={[
        { label: m.crumb, href: motos.length ? compareHref() : undefined },
        ...(motos.length
          ? [{ label: motos.map(compareMotoName).join(" vs ") }]
          : []),
      ]}
      outline={
        motos.length ? (
          <SectionNav
            items={compareSections(m)}
            ariaLabel={catalog.sectionNavAria}
          />
        ) : undefined
      }
    >
      {motos.length ? (
        <>
          <CompareStage motos={motos} onAdd={() => openPicker()} />
          <CompareRace
            key={key}
            id={COMPARE_SECTION_IDS.race}
            motos={motos}
            races={races}
          />
          <CompareRoad id={COMPARE_SECTION_IDS.road} motos={motos} />
          <CompareFitSection id={COMPARE_SECTION_IDS.fit} motos={motos} />
          <CompareSpecsSection id={COMPARE_SECTION_IDS.specs} motos={motos} />
        </>
      ) : (
        <CompareTypeGroups types={types} onSelect={openPicker} />
      )}
      {picker.id ? (
        <ComparePicker
          key={picker.id}
          open={picker.open}
          selected={motos}
          initialType={picker.type}
          types={types}
          loadMotos={loadMotos}
          onClose={() => setPicker((last) => ({ ...last, open: false }))}
        />
      ) : null}
    </BrowseLayout>
  );
}
