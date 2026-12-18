import type { ReactNode } from "react";
import type { DirectorySortMode } from "../types";

export interface DirectoryDiscoveryControlsProps {
  query: string;
  sort: DirectorySortMode;
  discoveryLabel: string;
  searchLabel: string;
  searchPlaceholder: string;
  sortLabel: string;
  sortCount: string;
  sortRecent: string;
  sortName: string;
  resultSummary?: string;
  activitySelector?: ReactNode;
  selectedLocation: string;
  clearLabel: string;
  hasActiveFilters: boolean;
  geography: ReactNode;
  onQueryChange: (query: string) => void;
  onSortChange: (sort: DirectorySortMode) => void;
  onClearAll: () => void;
}
