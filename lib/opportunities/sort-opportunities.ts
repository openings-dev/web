import type { OpportunityItem } from "./types";
import type { OpportunitySortOrder } from "./enums";

type SortableOpportunity = Pick<
  OpportunityItem,
  "id" | "createdAt" | "updatedAt"
>;

export function compareOpportunities(
  left: SortableOpportunity,
  right: SortableOpportunity,
  sortOrder: OpportunitySortOrder,
): number {
  if (sortOrder === "relevance") return 0;

  const dateField = sortOrder === "updated" ? "updatedAt" : "createdAt";
  const leftDate = new Date(left[dateField]).getTime();
  const rightDate = new Date(right[dateField]).getTime();
  const dateComparison = sortOrder === "oldest"
    ? leftDate - rightDate
    : rightDate - leftDate;

  return dateComparison || left.id.localeCompare(right.id);
}
