import { ArrowDownUp, RotateCcw, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DirectorySortMode } from "../types";
import type { DirectoryDiscoveryControlsProps } from "./types";

export function DirectoryDiscoveryControls({
  query,
  sort,
  discoveryLabel,
  searchLabel,
  searchPlaceholder,
  sortLabel,
  sortCount,
  sortRecent,
  sortName,
  resultSummary,
  activitySelector,
  selectedLocation,
  clearLabel,
  hasActiveFilters,
  geography,
  onQueryChange,
  onSortChange,
  onClearAll,
}: DirectoryDiscoveryControlsProps): React.ReactNode {
  const sortOptions = {
    [DirectorySortMode.Count]: sortCount,
    [DirectorySortMode.Recent]: sortRecent,
    [DirectorySortMode.Name]: sortName,
  };

  return (
    <section aria-label={discoveryLabel} className="mb-3.5">
      <div className="grid grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-y-5 md:grid-cols-[minmax(0,1fr)_minmax(11rem,17%)_minmax(13rem,23%)] md:gap-x-4 md:gap-y-10 xl:gap-x-6">
        <Input
          id="directory-search"
          aria-label={searchLabel}
          type="search"
          value={query}
          placeholder={searchPlaceholder}
          leadingVisual={<Search />}
          containerClassName="col-span-full h-13 gap-3.5 bg-paper px-4 md:col-span-1 [&_svg]:size-5"
          className="md:text-[0.9375rem]"
          onChange={(event) => onQueryChange(event.target.value)}
        />

        <div className="col-start-2 row-start-2 min-w-0 md:row-start-1">
          {geography}
        </div>

        <label className="relative col-start-3 row-start-2 flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-control text-[0.9375rem] font-semibold text-muted-foreground transition-colors hover:bg-surface-muted focus-within:ring-2 focus-within:ring-ring md:row-start-1 md:min-h-13 md:border md:border-control md:bg-paper md:px-3 md:text-foreground">
          <ArrowDownUp aria-hidden="true" className="size-4.5 shrink-0 max-md:order-last" />
          <span aria-hidden="true" className="hidden min-[360px]:inline md:hidden">
            {sortLabel}
          </span>
          <span aria-hidden="true" className="hidden min-w-0 text-center leading-snug md:block">
            {sortOptions[sort]}
          </span>
          <select
            id="directory-sort"
            aria-label={sortLabel}
            value={sort}
            className="absolute inset-0 size-full opacity-0"
            onChange={(event) => {
              const choice = Object.values(DirectorySortMode).find((value) => value === event.target.value);
              if (choice) onSortChange(choice);
            }}
          >
            {Object.values(DirectorySortMode).map((value) => (
              <option key={value} value={value}>{sortOptions[value]}</option>
            ))}
          </select>
        </label>

        <div className="col-start-1 row-start-2 flex min-h-11 min-w-0 items-center md:col-span-2">
          <div className="relative flex min-h-11 min-w-0 items-center gap-1 rounded-control text-foreground has-[select:focus-visible]:ring-2 has-[select:focus-visible]:ring-ring">
            <p className="font-tabular text-sm font-semibold [overflow-wrap:anywhere]" role="status" aria-atomic="true">
              {resultSummary}
            </p>
            {activitySelector}
          </div>
        </div>
        {hasActiveFilters ? (
          <div className="col-span-full -mt-4 flex min-w-0 flex-wrap items-center gap-x-2 md:col-span-1 md:col-start-3 md:row-start-2 md:mt-0 md:justify-end">
            {selectedLocation ? (
              <span className="text-sm font-medium text-primary-deep [overflow-wrap:anywhere] md:hidden">
                {selectedLocation}
              </span>
            ) : null}
            <Button type="button" variant="ghost" size="sm" onClick={onClearAll}>
              <RotateCcw aria-hidden="true" />
              {clearLabel}
            </Button>
          </div>
        ) : null}
      </div>
    </section>
  );
}
