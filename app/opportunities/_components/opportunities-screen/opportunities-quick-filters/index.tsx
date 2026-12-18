"use client";

import * as React from "react";
import { Globe, LockKeyhole, SlidersHorizontal } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { SearchField } from "./search-field";
import { useActiveCriteria } from "../controller/use-active-criteria";
import { Select } from "@/components/ui/select";
import { SelectContent } from "@/components/ui/select/select-content";
import { SelectItem } from "@/components/ui/select/select-item";
import { SelectTrigger } from "@/components/ui/select/select-trigger";
import { SelectValue } from "@/components/ui/select/select-value";
import { useI18n } from "@/components/providers/i18n-provider/use-i18n";
import { removeActiveOpportunityFilter } from "@/app/opportunities/_components/opportunities-screen/controller/active-filters";
import { ShareableProfileKind } from "@/app/opportunities/_components/opportunities-screen/types";
import type {
  ActiveOpportunityFilter,
  FilterOption,
  OpportunitiesQuickFiltersProps,
} from "@/app/opportunities/_components/opportunities-screen/types";
import { formatTemplate } from "@/lib/utils/format-template";
import { ActiveFilterList } from "./active-filter-list";
import { ShareDiscovery } from "../share-discovery";
import { StackMultiSelect } from "./stack-multi-select";
import { ADVANCED_FILTERS_DIALOG_ID } from "@/app/opportunities/_components/opportunities-screen/opportunities-filters/constants";
import { DiscoveryShortcuts } from "./discovery-shortcuts";

interface QuickSelectProps {
  locale: string;
  value?: string;
  placeholder: string;
  allLabel?: string;
  options: FilterOption[];
  disabled?: boolean;
  triggerProps?: Omit<React.ComponentProps<typeof SelectTrigger>, "children" | "className">;
  onValueChange: (value: string) => void;
}

function QuickSelect({
  locale,
  value,
  placeholder,
  allLabel,
  options,
  disabled,
  triggerProps,
  onValueChange,
}: QuickSelectProps): React.ReactNode {
  return (
    <Select value={value} onValueChange={onValueChange} disabled={disabled}>
      <SelectTrigger
        {...triggerProps}
        className="h-[54px] gap-2 rounded-[13px] bg-paper px-4 text-[15px] font-medium shadow-none [&>span]:flex-1"
      >
        <Globe aria-hidden="true" className="size-4 shrink-0" />
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent>
        {allLabel ? <SelectItem value="all">{allLabel}</SelectItem> : null}
        {options.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label} ({option.count.toLocaleString(locale)})
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

export function OpportunitiesQuickFilters({
  filters,
  options,
  activeFiltersCount,
  advancedFiltersOpen,
  onOpenAdvancedFilters,
  onFieldChange,
  onSearchSubmitted,
  onClearFilters,
  forcedScope,
}: OpportunitiesQuickFiltersProps): React.ReactNode {
  const { locale, messages } = useI18n();
  const filterMessages = messages.opportunities.filters;
  const forcedScopeLabel = forcedScope
    ? formatTemplate(
        forcedScope.kind === ShareableProfileKind.Community
          ? messages.profiles.workspaceCommunityScope
          : messages.profiles.workspacePublisherScope,
        { identity: forcedScope.identity },
      )
    : null;
  const selectedStacks = React.useMemo(() => filters.technologies, [filters.technologies]);
  const activeItems = useActiveCriteria(filters, options, forcedScope);
  const handleStackChange = React.useCallback(
    (values: string[]) => {
      onFieldChange("technologies", values);
    },
    [onFieldChange],
  );

  const handleRemoveFilter = React.useCallback(
    (item: ActiveOpportunityFilter) => {
      removeActiveOpportunityFilter(item, filters, onFieldChange);
    },
    [filters, onFieldChange],
  );

  return (
    <section className="min-w-0" aria-label={filterMessages.ariaLabel}>
      {forcedScopeLabel ? (
        <div className="mb-3 flex min-w-0 items-center">
          <Badge tone="primary" className="max-w-full">
            <LockKeyhole aria-hidden="true" />
            {forcedScopeLabel}
          </Badge>
        </div>
      ) : null}
      <div className="grid min-w-0 grid-cols-[minmax(0,1fr)_3.5rem] gap-3 @min-[54rem]:grid-cols-[minmax(0,1fr)_12.875rem_11.875rem_auto] @min-[64rem]:gap-4">
        <SearchField
          filters={filters}
          options={options}
          onFieldChange={onFieldChange}
          onSearchSubmitted={onSearchSubmitted}
        />

        <Field
          label={filterMessages.countryLabel}
          controlId="opportunity-quick-country"
          className="hidden min-w-0 @min-[54rem]:grid [&>label]:sr-only"
        >
          {(controlProps) => (
            <QuickSelect
              locale={locale}
              triggerProps={controlProps}
              placeholder={filterMessages.countryPlaceholder}
              allLabel={filterMessages.allCountries}
              value={filters.country}
              options={options.countries}
              onValueChange={(value) => onFieldChange("country", value)}
            />
          )}
        </Field>

        <Field
          label={filterMessages.stackLabel}
          controlId="opportunity-quick-stack"
          className="hidden min-w-0 @min-[54rem]:grid [&>label]:sr-only"
        >
          {(controlProps) => (
            <StackMultiSelect
              applyLabel={filterMessages.applyStack}
              clearLabel={filterMessages.clearStack}
              locale={locale}
              triggerId={controlProps.id ?? "opportunity-quick-stack"}
              placeholder={filterMessages.stackPlaceholder}
              selectedCountLabel={formatTemplate(filterMessages.stackSelectedCount, {
                count: selectedStacks.length.toLocaleString(locale),
              })}
              selectedValues={selectedStacks}
              options={options.technologies}
              disabled={options.technologies.length === 0}
              onApply={handleStackChange}
            />
          )}
        </Field>

        <Button
          id="opportunity-advanced-filters-trigger"
          type="button"
          variant="outline"
          className="relative h-[54px] w-full justify-center rounded-[13px] border-control bg-paper px-2 text-[15px] @min-[54rem]:min-w-32 @min-[64rem]:min-w-[158px]"
          aria-expanded={advancedFiltersOpen}
          aria-controls={ADVANCED_FILTERS_DIALOG_ID}
          aria-haspopup="dialog"
          onClick={onOpenAdvancedFilters}
        >
          <SlidersHorizontal aria-hidden="true" />
          <span className="sr-only @min-[54rem]:not-sr-only">{messages.opportunities.workspace.filters}</span>
          {activeFiltersCount > 0 ? (
            <Badge tone="primary" size="compact" className="absolute -right-1 -top-1 @min-[54rem]:static">
              {activeFiltersCount}
            </Badge>
          ) : null}
        </Button>
      </div>

      {!activeFiltersCount && (
        <DiscoveryShortcuts filters={filters} onFieldChange={onFieldChange} curatedLinks={!forcedScope} />
      )}

      {activeFiltersCount > 0 ? (
        <div className="flex flex-wrap items-center gap-x-3">
          <ActiveFilterList
            items={activeItems}
            clearAllLabel={filterMessages.reset}
            removeFilterLabel={filterMessages.removeFilter}
            onRemove={handleRemoveFilter}
            onClearAll={onClearFilters}
            fallbackFocusId="opportunity-advanced-filters-trigger"
          />
          {!filters.savedOnly && !forcedScope && (
            <div className="mt-4 md:hidden">
              <ShareDiscovery />
            </div>
          )}
        </div>
      ) : null}
    </section>
  );
}
