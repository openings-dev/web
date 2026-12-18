"use client";

import * as React from "react";

import { DirectoryDiscoveryControls } from "@/app/_components/directory/directory-discovery-controls";
import { resolveDirectoryEmptyReason } from "@/app/_components/directory/empty-reason";
import { DirectoryScreenLayout } from "@/app/_components/directory/directory-screen-layout";
import {
  filterAndSortDirectoryItems,
  filterDirectoryItemsByQuery,
} from "@/app/_components/directory/sorting";
import { DirectorySortMode } from "@/app/_components/directory/types";
import { LocationFiltersPanel } from "@/app/_components/location-filters/location-filters-panel";
import { useLocationFilters } from "@/app/_components/location-filters/use-location-filters";
import { useI18n } from "@/components/providers/i18n-provider/use-i18n";
import { normalizeDirectoryQuery } from "@/lib/opportunities/summary-helpers";
import { formatTemplate } from "@/lib/utils/format-template";
import { localizedRegionName } from "@/lib/utils/localized-region-name";
import { ChevronDown } from "lucide-react";
import { CommunitiesList } from "./communities-list";
import type { CommunitiesScreenProps } from "./types";

enum Activity {
  Active = "active",
  NoOpenings = "no-openings",
  Error = "error",
  All = "all",
}

export function CommunitiesScreen({
  communities,
  sourceUnavailable,
  status,
}: CommunitiesScreenProps): React.ReactNode {
  const { locale, messages } = useI18n();
  const copy = messages.communities;
  const [activity, setActivity] = React.useState(Activity.Active);
  const sources = React.useMemo(() => {
    const states = new Map(status?.items.map((item) => [item.repository, item.state]));
    const groups: Record<Activity, typeof communities> = {
      [Activity.Active]: [],
      [Activity.NoOpenings]: [],
      [Activity.Error]: [],
      [Activity.All]: communities,
    };
    for (const community of communities) {
      const state = states.get(community.repository) ??
        (community.opportunitiesCount > 0 ? "healthy" : "no-openings");
      groups[state === "healthy" ? Activity.Active : state].push(community);
    }
    return groups;
  }, [communities, status]);
  const activityOptions = {
    [Activity.Active]: copy.filters.activeOnly,
    [Activity.NoOpenings]: copy.filters.noOpenings,
    [Activity.Error]: copy.filters.withErrors,
    [Activity.All]: copy.filters.allSources,
  };
  const directoryItems = sources[activity];
  const {
    filters,
    regionOptions,
    countryOptions,
    filteredItems,
    activeFilters,
    hasActiveFilters: hasGeography,
    handleRegionChange,
    handleCountryChange,
    handleClear,
  } = useLocationFilters({ items: directoryItems });
  const [query, setQuery] = React.useState("");
  const [sort, setSort] = React.useState<DirectorySortMode>(
    DirectorySortMode.Count,
  );
  const hasQuery = normalizeDirectoryQuery(query, locale).length > 0;
  const queryMatchedCommunities = React.useMemo(
    () =>
      filterDirectoryItemsByQuery({
        items: directoryItems,
        locale,
        query,
        getSearchValues: (item) => [item.name, item.repository],
      }),
    [directoryItems, locale, query],
  );
  const visibleCommunities = React.useMemo(
    () =>
      filterAndSortDirectoryItems({
        items: filteredItems,
        locale,
        query,
        sort,
        getIdentity: (item) => item.repository,
        getSearchValues: (item) => [item.name, item.repository],
      }),
    [filteredItems, locale, query, sort],
  );
  const count = visibleCommunities.length.toLocaleString(locale);
  const allSummary = visibleCommunities.length === 1
    ? copy.list.summaryOne
    : formatTemplate(copy.list.summary, { count });
  const activeSummary = visibleCommunities.length === 1
    ? copy.list.summaryActiveOne
    : formatTemplate(copy.list.summaryActive, { count });
  const resultSummary = activity === Activity.All
    ? allSummary
    : activity === Activity.Active
      ? activeSummary
      : formatTemplate(activityOptions[activity], { count });
  const emptyReason = resolveDirectoryEmptyReason({
    sourceUnavailable,
    sourceCount: directoryItems.length,
    visibleCount: visibleCommunities.length,
    queryMatchCount: queryMatchedCommunities.length,
    geographyMatchCount: filteredItems.length,
    hasQuery,
    hasGeography,
  });
  const handleClearAll = React.useCallback(() => {
    setQuery("");
    setActivity(Activity.Active);
    handleClear();
  }, [handleClear, setQuery]);

  return (
    <DirectoryScreenLayout
      title={copy.header.title}
      description={copy.header.description}
      discovery={(
        <DirectoryDiscoveryControls
          query={query}
          sort={sort}
          discoveryLabel={copy.filters.discoveryLabel}
          searchLabel={copy.filters.searchLabel}
          searchPlaceholder={copy.filters.searchPlaceholder}
          sortLabel={copy.filters.sortLabel}
          sortCount={copy.filters.sortCount}
          sortRecent={copy.filters.sortRecent}
          sortName={copy.filters.sortName}
          resultSummary={sourceUnavailable ? undefined : resultSummary}
          activitySelector={sourceUnavailable ? null : (
            <>
              <ChevronDown aria-hidden="true" className="size-4 shrink-0 text-primary-deep" />
              <select
                aria-label={copy.filters.activityLabel}
                value={activity}
                className="absolute inset-0 size-full opacity-0"
                onChange={(event) => {
                  const choice = Object.values(Activity).find((value) => value === event.target.value);
                  if (choice) setActivity(choice);
                }}
              >
                {Object.values(Activity).map((value) => (
                  <option key={value} value={value} disabled={value === Activity.Error && !status}>
                    {formatTemplate(activityOptions[value], {
                      count: sources[value].length.toLocaleString(locale),
                    })}
                  </option>
                ))}
              </select>
            </>
          )}
          selectedLocation={activeFilters.map(({ value }) => localizedRegionName(value, locale)).join(", ")}
          clearLabel={copy.filters.clear}
          hasActiveFilters={hasQuery || hasGeography || activity !== Activity.Active}
          onQueryChange={setQuery}
          onSortChange={setSort}
          onClearAll={handleClearAll}
          geography={(
            <LocationFiltersPanel
              locale={locale}
              filtersMessages={copy.filters}
              state={filters}
              regions={regionOptions}
              countries={countryOptions}
              onRegionChange={handleRegionChange}
              onCountryChange={handleCountryChange}
            />
          )}
        />
      )}
      list={(
        <CommunitiesList
          locale={locale}
          listMessages={copy.list}
          items={visibleCommunities}
          emptyReason={emptyReason}
          emptyActivity={activity !== Activity.Active && !directoryItems.length && !sourceUnavailable}
          onClearAll={handleClearAll}
        />
      )}
    />
  );
}
