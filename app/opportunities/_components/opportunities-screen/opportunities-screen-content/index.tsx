import * as React from "react";
import { useResultPosition } from "../controller/use-result-position";
import { cn } from "@/lib/utils/tailwind";
import { buildCommunityPath, buildUserPath } from "@/lib/opportunities/routing";
import { useRouter } from "next/navigation";
import { localizedEntryPath } from "@/lib/navigation/localized-routes";
import { useI18n } from "@/components/providers/i18n-provider/use-i18n";
import { OpportunitiesFilters } from "@/app/opportunities/_components/opportunities-screen/opportunities-filters";
import { OpportunitiesList } from "@/app/opportunities/_components/opportunities-screen/opportunities-list";
import { OpportunitiesQuickFilters } from "@/app/opportunities/_components/opportunities-screen/opportunities-quick-filters";
import { OpportunitiesToolbar } from "@/app/opportunities/_components/opportunities-screen/opportunities-toolbar";
import { OpportunityDrawer } from "@/app/opportunities/_components/opportunities-screen/opportunity-drawer";
import {
  opportunitiesBodyStyles,
  opportunitiesMainStyles,
} from "@/app/opportunities/_components/opportunities-screen/styles";
import { ComparisonPanel } from "@/app/opportunities/_components/opportunities-screen/comparison-panel";
import { NewForYou } from "@/app/opportunities/_components/opportunities-screen/new-for-you";

import type { OpportunitiesScreenContentProps } from "./types";

export function OpportunitiesScreenContent({ controller }: OpportunitiesScreenContentProps): React.ReactNode {
  const router = useRouter();
  const rememberPosition = useResultPosition(controller.selectedOpportunityId);
  const openCommunity = (repository: string) => router.push(buildCommunityPath(repository));
  const openAuthor = (handle: string) => router.push(buildUserPath(handle));
  const { locale } = useI18n();
  const { savedOnly } = controller.normalizedFilters;
  return (
    <>
      <div
        className={cn(
          "min-w-0",
          controller.isDetailsOpen &&
            "lg:grid lg:grid-cols-[minmax(0,536fr)_minmax(0,684fr)] lg:items-start lg:gap-x-8 xl:gap-x-11",
        )}
      >
        <div className="@container flex min-w-0 flex-col gap-5">
          {((!savedOnly && !controller.forcedScope) ||
            controller.activeFiltersCount > (savedOnly ? 1 : 0)) && (
            <OpportunitiesQuickFilters
              filters={controller.normalizedFilters}
              options={controller.options}
              activeFiltersCount={controller.activeFiltersCount}
              advancedFiltersOpen={controller.filtersModalOpen}
              onOpenAdvancedFilters={() => controller.setFiltersModalOpen(true)}
              onFieldChange={controller.handleFieldChange}
              onSearchSubmitted={controller.handleSearchSubmitted}
              onClearFilters={controller.handleClearFilters}
              forcedScope={controller.forcedScope}
            />
          )}
          {!savedOnly && !controller.isDetailsOpen && (
            <NewForYou
              previousVisitAt={controller.previousVisitAt}
              hasPersistedPreferences={controller.hasPersistedPreferences}
              hasForcedScope={Boolean(controller.forcedScope)}
              newOnly={controller.normalizedFilters.newOnly}
              onShowNew={() =>
                router.push(localizedEntryPath("/opportunities", locale) + "?new=true&follow=true")
              }
            />
          )}

          <div className={opportunitiesBodyStyles}>
            <div className={opportunitiesMainStyles}>
              <OpportunitiesToolbar
                rangeLabel={controller.rangeLabel}
                resultCount={controller.totalCount}
                lastUpdatedAt={controller.lastUpdatedAt}
                isLoading={controller.isLoading}
                hasLoadError={controller.hasLoadError}
                sortOrder={controller.normalizedFilters.sortOrder}
                searchActive={Boolean(controller.normalizedFilters.searchText.trim())}
                viewMode={controller.normalizedFilters.viewMode}
                shareableDiscovery={Boolean(controller.forcedScope) && controller.hasActiveFilters}
                onSortOrderChange={(value) => controller.handleFieldChange("sortOrder", value)}
                onViewModeChange={(value) => controller.handleFieldChange("viewMode", value)}
              />

              <OpportunitiesList
                savedOnly={savedOnly}
                newOnly={controller.normalizedFilters.newOnly}
                items={controller.visibleOpportunities}
                viewMode={controller.normalizedFilters.viewMode}
                selectedOpportunityId={controller.selectedOpportunityId}
                isLoading={controller.isLoading}
                hasLoadError={controller.hasLoadError}
                hasLoadMoreError={controller.hasLoadMoreError}
                isFetchingMore={controller.isFetchingMore}
                hasMore={controller.hasMore}
                hasActiveFilters={controller.hasActiveFilters}
                skeletonCount={Math.min(controller.normalizedFilters.itemsPerPage, 8)}
                onLoadMore={controller.handleLoadMore}
                onClearFilters={controller.handleClearFilters}
                onSelectOpportunity={(item) => {
                  rememberPosition(item.id);
                  controller.markViewed(item.id);
                  controller.setSelectedOpportunityId(item.id);
                }}
                onCommunitySelect={openCommunity}
                onAuthorSelect={openAuthor}
                hideCommunityIdentity={controller.hideCommunityIdentity}
                hideAuthorIdentity={controller.hideAuthorIdentity}
                savedIds={controller.savedIds}
                comparisonIds={controller.comparisonIds}
                previousVisitAt={controller.previousVisitAt}
                viewedIds={controller.viewedIds}
                onToggleSaved={controller.toggleSaved}
                onToggleComparison={controller.toggleComparison}
              />
            </div>
          </div>
        </div>
        <OpportunityDrawer
          item={controller.selectedOpportunity}
          open={controller.isDetailsOpen}
          selectedOpportunityId={controller.selectedOpportunityId}
          selectionStatus={controller.selectionStatus}
          hideCommunityIdentity={controller.hideCommunityIdentity}
          hideAuthorIdentity={controller.hideAuthorIdentity}
          onClose={controller.closeSelectedOpportunity}
          onCommunitySelect={openCommunity}
          onAuthorSelect={openAuthor}
          savedIds={controller.savedIds}
          onToggleSaved={controller.toggleSaved}
        />
      </div>

      <OpportunitiesFilters
        state={controller.normalizedFilters}
        options={controller.options}
        open={controller.filtersModalOpen}
        resultCount={controller.totalCount}
        isLoading={controller.isLoading}
        hasLoadError={controller.hasLoadError}
        hasLoadMoreError={controller.hasLoadMoreError}
        activeFiltersCount={controller.activeFiltersCount}
        onOpenChange={controller.setFiltersModalOpen}
        onFieldChange={controller.handleFieldChange}
        onToggleTag={controller.handleToggleTag}
        onToggleAuthor={controller.handleToggleAuthor}
        onClearFilters={controller.handleClearFilters}
        forcedScope={controller.forcedScope}
      />
      {!controller.isDetailsOpen && (
        <ComparisonPanel
          items={controller.comparisonItems}
          onRemove={controller.removeComparison}
          onClear={controller.clearComparison}
        />
      )}
    </>
  );
}
