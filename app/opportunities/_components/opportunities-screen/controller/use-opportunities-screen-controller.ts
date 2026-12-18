import * as React from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { useI18n } from "@/components/providers/i18n-provider/use-i18n";
import { ALL_FILTER_VALUE, DEFAULT_FILTERS } from "./defaults";
import { buildServerFilters } from "./server-filters";
import { normalizeForcedAuthor } from "./normalize-forced-author";
import { useRepositoryFilterRegistry } from "./repository-filter-registry";
import { useDerivedOpportunities } from "./use-derived-opportunities";
import { useFiltersState } from "./use-filters-state";
import { useLoadMoreHandler } from "./use-load-more-handler";
import { useRemoteOpportunities } from "./use-remote-opportunities";
import { replaceOpportunityUrl, useUrlSync } from "./use-url-sync";
import {
  useSelectedOpportunity,
  useSelectedOpportunityId,
} from "./use-selected-opportunity";
import type { OpportunitiesScreenProps } from "@/app/opportunities/_components/opportunities-screen/types";
import {
  normalizeSelectedOpportunityId,
  profileScopeFromScreenProps,
} from "./profile-summary";
import { useLocalDiscovery } from "./use-local-discovery";
import { useDiscoveryTelemetry } from "./use-discovery-telemetry";
import type { OpportunityFiltersState } from "../types";

export function useOpportunitiesScreenController({
  forcedRepository,
  forcedAuthor,
}: OpportunitiesScreenProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { locale, messages } = useI18n();
  const opportunitiesMessages = messages.opportunities;
  const localDiscovery = useLocalDiscovery();
  const { markViewed } = localDiscovery;
  const normalizedForcedRepository = forcedRepository?.trim() || null;
  const normalizedForcedAuthor = normalizeForcedAuthor(forcedAuthor);
  const selectedOpportunityIdFromUrl = normalizeSelectedOpportunityId(searchParams.get("job"));
  const repositoryRegistry = useRepositoryFilterRegistry();
  const [filtersModalOpen, setFiltersModalOpen] = React.useState(false);
  const {
    filters,
    isApplyingUrlFilters,
    setFilters,
    handleFieldChange,
    handleToggleTag,
    handleToggleAuthor,
    handleClearFilters,
  } = useFiltersState({
    searchParamsValue: searchParams.toString(),
    forcedRepository: normalizedForcedRepository,
    forcedAuthor: normalizedForcedAuthor,
    registry: repositoryRegistry.registry,
    resetSuccessMessage: opportunitiesMessages.feedback.filtersReset,
  });
  // Saving or viewing a job only changes results inside the corresponding list.
  const included = filters.savedOnly ? localDiscovery.savedIds : undefined;
  const excluded = filters.newOnly ? localDiscovery.viewedIds : undefined;
  const createdAfter = filters.newOnly ? localDiscovery.previousVisitAt : null;
  const serverFilters = React.useMemo(
    () =>
      buildServerFilters(
        {
          repository: filters.repository,
          region: filters.region,
          country: filters.country,
          sortOrder: filters.sortOrder,
          searchText: filters.searchText,
          tags: filters.tags,
          authors: filters.authors,
          workModels: filters.workModels,
          areas: filters.areas,
          technologies: filters.technologies,
          technologyMatch: filters.technologyMatch,
          seniority: filters.seniority,
          employmentTypes: filters.employmentTypes,
          languages: filters.languages,
          freshnessDays: filters.freshnessDays,
        },
        normalizedForcedRepository,
        normalizedForcedAuthor,
        repositoryRegistry.registry,
        {
          includedIds: included ? [...included] : [],
          includedIdsActive: filters.savedOnly,
          excludedIds: excluded ? [...excluded] : [],
          createdAfter,
        },
      ),
    [
      filters.authors,
      filters.areas,
      filters.country,
      filters.employmentTypes,
      filters.freshnessDays,
      filters.region,
      filters.repository,
      filters.seniority,
      filters.searchText,
      filters.sortOrder,
      filters.tags,
      filters.technologies,
      filters.technologyMatch,
      filters.languages,
      filters.workModels,
      normalizedForcedAuthor,
      normalizedForcedRepository,
      included,
      excluded,
      createdAfter,
      filters.savedOnly,
      repositoryRegistry.registry,
    ],
  );
  const {
    selectedOpportunityId,
    isApplyingSelectedIdFromUrl,
    setSelectedOpportunityId,
  } = useSelectedOpportunityId(selectedOpportunityIdFromUrl);
  const closeSelectedOpportunity = React.useCallback(() => {
    setSelectedOpportunityId(null);

    const nextSearchParams = new URLSearchParams(searchParams.toString());
    nextSearchParams.delete("job");
    const nextSearch = nextSearchParams.toString();

    replaceOpportunityUrl(nextSearch ? `${pathname}?${nextSearch}` : pathname);
  }, [pathname, searchParams, setSelectedOpportunityId]);
  const handleBeforeReload = React.useCallback(() => {
    setFilters((previous) => (previous.page === 1 ? previous : { ...previous, page: 1 }));
  }, [setFilters]);
  const remote = useRemoteOpportunities({
    serverFilters,
    enabled: !repositoryRegistry.isLoading,
    onBeforeReload: handleBeforeReload,
  });
  const derived = useDerivedOpportunities({
    opportunities: remote.opportunities,
    facetCounts: remote.facetCounts,
    filters,
    selectedOpportunityId,
    forcedRepository: normalizedForcedRepository,
    forcedAuthor: normalizedForcedAuthor,
    registry: repositoryRegistry.registry,
    remoteFilteredCount: remote.filteredCount,
    locale,
    rangeMessages: opportunitiesMessages.range,
    savedIds: localDiscovery.savedIds,
    viewedIds: localDiscovery.viewedIds,
    previousVisitAt: localDiscovery.previousVisitAt,
  });
  const discoveryTelemetry = useDiscoveryTelemetry({
    filters: derived.normalizedFilters,
    locale,
    resultCount: derived.totalCount,
    activeFilterCount: derived.activeFiltersCount,
  });
  const handleTelemetryFieldChange = React.useCallback(
    <Field extends keyof OpportunityFiltersState>(
      field: Field,
      value: OpportunityFiltersState[Field],
    ) => {
      if (selectedOpportunityId) closeSelectedOpportunity();
      discoveryTelemetry.trackFilter(field, value);
      handleFieldChange(field, value);
    },
    [closeSelectedOpportunity, discoveryTelemetry, handleFieldChange, selectedOpportunityId],
  );
  const {
    selectedOpportunity,
    selectionStatus,
  } = useSelectedOpportunity({
    loadedOpportunity: derived.selectedOpportunity,
    selectedOpportunityId,
    forcedRepository: normalizedForcedRepository,
    forcedAuthor: normalizedForcedAuthor,
  });
  React.useEffect(() => {
    if (selectedOpportunity) markViewed(selectedOpportunity.id);
  }, [markViewed, selectedOpportunity]);
  const forcedScope = React.useMemo(
    () => profileScopeFromScreenProps(
      normalizedForcedRepository,
      normalizedForcedAuthor,
    ),
    [normalizedForcedAuthor, normalizedForcedRepository],
  );
  const filtersForUrl = React.useMemo(
    () => {
      const normalized = {
        ...derived.normalizedFilters,
        page: derived.currentPage,
      };

      return {
        ...normalized,
        repository: normalizedForcedRepository
          ? DEFAULT_FILTERS.repository
          : normalized.repository,
        authors: normalizedForcedAuthor ? [] : normalized.authors,
      };
    },
    [
      derived.currentPage,
      derived.normalizedFilters,
      normalizedForcedAuthor,
      normalizedForcedRepository,
    ],
  );
  const preservedParamsForUrl = React.useMemo(
    () => ({ job: selectedOpportunityId }),
    [selectedOpportunityId],
  );
  useUrlSync({
    enabled:
      !isApplyingUrlFilters &&
      !isApplyingSelectedIdFromUrl &&
      !remote.isLoading &&
      !remote.hasLoadError,
    pathname,
    currentSearch: searchParams.toString(),
    filtersForUrl,
    preservedParams: preservedParamsForUrl,
    defaultCountry: normalizedForcedAuthor || normalizedForcedRepository
      ? ALL_FILTER_VALUE
      : DEFAULT_FILTERS.country,
  });
  const hasMore = (!filters.newOnly || Boolean(localDiscovery.previousVisitAt)) && !remote.hasLoadMoreError &&
    (derived.currentPage < derived.totalPages || remote.hasMoreRemote);
  const handleLoadMore = useLoadMoreHandler({
    currentPage: derived.currentPage,
    totalPages: derived.totalPages,
    loadedCount: derived.loadedCount,
    totalCount: derived.totalCount,
    itemsPerPage: derived.normalizedFilters.itemsPerPage,
    isLoading: remote.isLoading,
    isFetchingMore: remote.isFetchingMore,
    hasMoreRemote: remote.hasMoreRemote,
    nextCursor: remote.nextCursor,
    setFilters,
    loadMoreFromApi: remote.loadMoreFromApi,
  });
  return {
    opportunitiesMessages,
    headerKicker: opportunitiesMessages.header.kicker,
    headerTitle: opportunitiesMessages.header.title,
    headerDescription: opportunitiesMessages.header.description,
    forcedScope,
    hideCommunityIdentity: Boolean(normalizedForcedRepository),
    hideAuthorIdentity: Boolean(normalizedForcedAuthor),
    lastUpdatedAt: remote.lastUpdatedAt ?? remote.snapshotGeneratedAt,
    filtersModalOpen,
    setFiltersModalOpen,
    handleFieldChange: handleTelemetryFieldChange,
    handleSearchSubmitted: discoveryTelemetry.trackSearch,
    handleToggleTag,
    handleToggleAuthor,
    handleClearFilters: (options?: { announce?: boolean }) => {
      if (selectedOpportunityId) closeSelectedOpportunity();
      handleClearFilters(options);
    },
    handleLoadMore,
    hasMore,
    hasLoadMoreError: remote.hasLoadMoreError,
    selectedOpportunity,
    selectionStatus,
    isDetailsOpen: Boolean(selectedOpportunityId),
    selectedOpportunityId,
    options: derived.options,
    normalizedFilters: derived.normalizedFilters,
    rangeLabel: derived.rangeLabel,
    totalCount: derived.totalCount,
    currentPage: derived.currentPage,
    totalPages: derived.totalPages,
    activeFiltersCount: derived.activeFiltersCount,
    hasActiveFilters: derived.hasActiveFilters,
    visibleOpportunities: derived.visibleOpportunities,
    isLoading: remote.isLoading,
    hasLoadError: remote.hasLoadError,
    isFetchingMore: remote.isFetchingMore,
    ...localDiscovery,
    setSelectedOpportunityId,
    closeSelectedOpportunity,
    comparisonItems: localDiscovery.comparisonItems,
  };
}
