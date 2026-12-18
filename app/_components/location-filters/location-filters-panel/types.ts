import type {
  LocationFilterOption,
  LocationFiltersMessages,
  LocationFilterState,
} from "../types";

export interface LocationFiltersPanelProps {
  locale: string;
  filtersMessages: LocationFiltersMessages;
  state: LocationFilterState;
  regions: LocationFilterOption[];
  countries: LocationFilterOption[];
  onRegionChange: (value: string) => void;
  onCountryChange: (value: string) => void;
}
