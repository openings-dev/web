import * as React from "react";
import { useI18n } from "@/components/providers/i18n-provider/use-i18n";
import { getFactLabel } from "../../opportunity-details/facts";
import {
  ShareableProfileKind,
  type OpportunitiesQuickFiltersProps,
  type ActiveOpportunityFilter,
} from "../types";
import { getActiveOpportunityFilters } from "./active-filters";

export function useActiveCriteria(
  filters: OpportunitiesQuickFiltersProps["filters"],
  options: OpportunitiesQuickFiltersProps["options"],
  forcedScope?: OpportunitiesQuickFiltersProps["forcedScope"],
) {
  const { locale, messages } = useI18n();
  const { discovery, filters: filterMessages } = messages.opportunities;
  return React.useMemo<ActiveOpportunityFilter[]>(() => {
    const forcedRepository =
      forcedScope?.kind === ShareableProfileKind.Community ? forcedScope.identity : null;
    const forcedAuthor =
      forcedScope?.kind === ShareableProfileKind.Publisher ? forcedScope.identity.replace(/^@/, "") : null;

    return getActiveOpportunityFilters(filters, forcedRepository, forcedAuthor).map((item) => {
      switch (item.kind) {
        case "search":
          return item;
        case "repository":
          return {
            ...item,
            label: options.repositories.find((option) => option.value === item.value)?.label ?? item.label,
          };
        case "region":
          return {
            ...item,
            label: options.regions.find((option) => option.value === item.value)?.label ?? item.label,
          };
        case "country":
          return {
            ...item,
            label:
              item.value === "all"
                ? filterMessages.allCountries
                : (options.countries.find((option) => option.value === item.value)?.label ?? item.label),
          };
        case "stack":
        case "advanced-tag":
          return {
            ...item,
            label: options.tags.find((option) => option.value === item.value)?.label ?? item.label,
          };
        case "author":
          return {
            ...item,
            label: options.authors.find((option) => option.value === item.value)?.label ?? `@${item.label}`,
          };
        case "sort":
          return {
            ...item,
            label:
              {
                relevance: filterMessages.sortRelevance,
                recent: filterMessages.sortRecent,
                oldest: filterMessages.sortOldest,
                updated: filterMessages.sortUpdated,
              }[item.value] ?? item.label,
          };
        case "work-model":
        case "area":
        case "technology":
        case "seniority":
        case "employment":
        case "language":
          return { ...item, label: getFactLabel(item.value, locale) };
        case "technology-match":
          return { ...item, label: filterMessages.technologyMatchAll };
        case "freshness":
          return { ...item, label: discovery.lastDays.replace("{days}", item.value) };
        case "saved":
          return { ...item, label: discovery.saved };
        case "new":
          return { ...item, label: discovery.newSinceVisit };
      }
    });
  }, [discovery, filterMessages, filters, forcedScope, locale, options]);
}
