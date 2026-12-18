import type { OpportunityItem } from "@/lib/opportunities/types";

export type ComparisonPanelProps = {
  gridItems: OpportunityItem[];
  items?: never;
  onRemove?: never;
  onClear?: never;
} | {
  gridItems?: never;
  items: OpportunityItem[];
  onRemove: (id: string) => void;
  onClear: () => void;
};
