"use client";

import {
  useUi,
  useUiMessages,
} from "../../../../../contexts/UiProvider/UiProvider.js";
import { formatMessage } from "../../../../../messages/merge.js";
import { COMPARE_PATH } from "../../../../../utils/compare/url.js";
import { SpecIcon } from "../../../../shared/atoms/icons/SpecIcon.js";
import { FacetIcon } from "../../../../shared/atoms/media/FacetIcon/FacetIcon.js";
import { Box } from "../../../../shared/atoms/layout/Box/Box.js";
import { ScrollPane } from "../../../../shared/atoms/layout/ScrollPane/ScrollPane.js";
import { SegmentedControl } from "../../../../shared/atoms/forms/SegmentedControl/SegmentedControl.js";
import { List } from "../../../../shared/atoms/layout/List/List.js";
import { ListItem } from "../../../../shared/atoms/layout/ListItem/ListItem.js";
import { ScrollRail } from "../../../../shared/atoms/layout/ScrollRail/ScrollRail.js";
import { Stack } from "../../../../shared/atoms/layout/Stack/Stack.js";
import { FilterChip } from "../../../../shared/molecules/forms/FilterChip/FilterChip.js";
import { Grid } from "../../../../shared/molecules/layout/Grid/Grid.js";
import { RankingLeader } from "../../../molecules/home/RankingLeader/RankingLeader.js";
import { RankingRow } from "../../../molecules/home/RankingRow/RankingRow.js";
import { HomeSection } from "../HomeSection/HomeSection.js";
import { useRankingChoice } from "./HomeRankings.hooks.js";
import type { HomeRankingsProps } from "./HomeRankings.type.js";

/** Best motos by what our tests measured: pick a class and a figure; each place leads to its test. */
export function HomeRankings({ rankings, groupIcons }: HomeRankingsProps) {
  const { home } = useUiMessages();
  const { Link } = useUi();
  const m = home.ranking;
  const { current, groups, metrics, setGroup, setMetric } =
    useRankingChoice(rankings);
  const { group, metric, entries } = current;
  const [leader, ...rest] = entries;

  return (
    <HomeSection
      kicker={m.kicker}
      title={formatMessage(m.titles[group][metric], { count: entries.length })}
      description={m.source}
      more={{ href: COMPARE_PATH, label: m.more }}
    >
      <Stack direction="row" wrap align="center" gap="md" mb="lg">
        {groups.length > 1 ? (
          <SegmentedControl
            aria-label={m.groupAria}
            options={groups.map((key) => m.groups[key])}
            icons={Object.fromEntries(
              // Only real pictures: without one the option keeps its words alone.
              groups
                .filter((key) => key === "electric" || groupIcons?.[key])
                .map((key) => [
                  m.groups[key],
                  <FacetIcon
                    key={key}
                    iconUrl={groupIcons?.[key]}
                    powertrainValue={
                      key === "electric" ? "electrico" : undefined
                    }
                    size="md"
                    variant="plain"
                  />,
                ]),
            )}
            value={m.groups[group]}
            onValueChange={(label) =>
              setGroup(groups.find((key) => m.groups[key] === label))
            }
          />
        ) : null}
        <Stack minWidthZero maxWidth="full">
          <ScrollRail aria-label={m.metricAria}>
            {metrics.map((key) => (
              <FilterChip
                key={key}
                selected={key === metric}
                icon={<SpecIcon name={key} size={16} />}
                onClick={() => setMetric(key)}
              >
                {m.metrics[key]}
              </FilterChip>
            ))}
          </ScrollRail>
        </Stack>
      </Stack>
      {/* A new key on each choice plays the entrance again. */}
      <Box key={`${group}-${metric}`} shell="rankingStagger">
        <Grid columns={1} columnsMd={2} gap="lg">
          <RankingLeader
            entry={leader!}
            metric={metric}
            readTest={m.readTest}
            Link={Link}
          />
          <Box shell="rankingPanel">
            <ScrollPane aria-label={m.listAria} fill>
              <Box shell="rankingPanelInner">
                <List component="ol" gap="none" divided>
                  {rest.map((entry) => (
                    <ListItem key={entry.id}>
                      <RankingRow
                        entry={entry}
                        metric={metric}
                        leader={leader!.value}
                        last={entries[entries.length - 1]!.value}
                        Link={Link}
                      />
                    </ListItem>
                  ))}
                </List>
              </Box>
            </ScrollPane>
          </Box>
        </Grid>
      </Box>
    </HomeSection>
  );
}
