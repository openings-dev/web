import type { OnFilterFieldChange, OpportunityFiltersState } from "../../types";

export interface DiscoveryShortcutsProps {
  filters: OpportunityFiltersState;
  onFieldChange: OnFilterFieldChange;
  curatedLinks?: boolean;
}
