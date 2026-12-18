"use client";

import * as React from "react";
import { Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/components/providers/i18n-provider/use-i18n";
import { formatTemplate } from "@/lib/utils/format-template";
import type { OpportunitiesFiltersProps } from "@/app/opportunities/_components/opportunities-screen/types";
import { ADVANCED_FILTERS_DIALOG_ID } from "./constants";
import { FilterFields } from "./filter-fields";

export function OpportunitiesFilters(props: OpportunitiesFiltersProps): React.ReactNode {
  const { locale, messages } = useI18n();
  const filterMessages = messages.opportunities.filters;
  const {
    open,
    resultCount,
    isLoading = false,
    hasLoadError = false,
    hasLoadMoreError = false,
    activeFiltersCount,
    onOpenChange,
    onToggleTag,
    onToggleAuthor,
    onClearFilters,
  } = props;
  const [dialogElement, setDialogElement] = React.useState<HTMLDialogElement | null>(null);
  const [resetAnnouncement, setResetAnnouncement] = React.useState("");

  React.useEffect(() => {
    const dialog = dialogElement;
    if (!dialog) return;

    if (!open) {
      if (dialog.open) dialog.close();
      return;
    }

    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const documentElementOverflow = document.documentElement.style.overflow;
    const bodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    if (!dialog.open) dialog.showModal();

    const frameId = window.requestAnimationFrame(() => {
      dialog.querySelector<HTMLElement>("[data-advanced-filters-close]")?.focus();
    });

    return () => {
      window.cancelAnimationFrame(frameId);
      if (dialog.open) dialog.close();
      document.documentElement.style.overflow = documentElementOverflow;
      document.body.style.overflow = bodyOverflow;
      previouslyFocused?.focus();
    };
  }, [dialogElement, open]);

  return (
    <dialog
      id={ADVANCED_FILTERS_DIALOG_ID}
      ref={setDialogElement}
      aria-labelledby="advanced-filters-title"
      className="m-auto w-[min(33rem,calc(100%-2rem))] max-w-none overflow-visible bg-transparent p-0 text-foreground backdrop:bg-overlay max-sm:mb-0 max-sm:w-full"
      onCancel={(event) => {
        event.preventDefault();
        onOpenChange(false);
      }}
      onClose={() => onOpenChange(false)}
      onClick={(event) => {
        if (event.target === event.currentTarget) onOpenChange(false);
      }}
    >
      <div className="flex max-h-[min(50rem,94dvh)] flex-col overflow-hidden rounded-[22px] border border-line bg-paper shadow-floating-lg max-sm:rounded-b-none">
        <header className="flex items-center justify-between gap-6 bg-paper px-5 py-4 sm:px-7 sm:py-5">
          <h2
            id="advanced-filters-title"
            className="font-display text-[27px] font-semibold tracking-[-0.03em]"
          >
            {messages.opportunities.workspace.filters}
          </h2>
          <Button
            data-advanced-filters-close
            type="button"
            variant="ghost"
            size="icon"
            aria-label={filterMessages.hide}
            onClick={() => onOpenChange(false)}
          >
            <X className="size-5" aria-hidden="true" />
          </Button>
        </header>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pb-6 sm:px-7">
          {(
            [
              ["workModels", filterMessages.workModeLabel],
              ["seniority", filterMessages.seniorityLabel],
              ["technologies", filterMessages.stackLabel],
            ] as const
          ).map(([field, label]) => {
            const selected = props.state[field];
            const options = props.options[field];
            const top = [...options].sort((a, b) => b.count - a.count).slice(0, 3);
            const values = new Set([...top.map(({ value }) => value), ...selected]);
            return values.size ? (
              <fieldset key={field} className="mb-6 min-w-0">
                <legend className="mb-3 text-base font-semibold">{label}</legend>
                <div className="flex min-w-0 flex-wrap gap-2">
                  {Array.from(values, (value) => (
                    <Button
                      key={value}
                      variant="outline"
                      aria-pressed={selected.includes(value)}
                      className="rounded-full px-4 aria-pressed:border-primary-deep aria-pressed:bg-primary-soft aria-pressed:text-primary-deep"
                      onClick={() =>
                        props.onFieldChange(
                          field,
                          selected.includes(value)
                            ? selected.filter((choice) => value !== choice)
                            : [...selected, value],
                        )
                      }
                    >
                      {selected.includes(value) && <Check aria-hidden="true" />}
                      {options.find((option) => option.value === value)?.label ?? value}
                    </Button>
                  ))}
                </div>
              </fieldset>
            ) : null;
          })}
          <FilterFields
            {...props}
            locale={locale}
            portalContainer={dialogElement}
            labels={{
              locationSectionLabel: filterMessages.locationSectionLabel,
              scopeSectionLabel: filterMessages.repositorySectionLabel,
              taxonomySectionLabel: filterMessages.tagsLabel,
              displaySectionLabel: filterMessages.sortLabel,
              repositoryLabel: filterMessages.repositoryLabel,
              repositoryPlaceholder: filterMessages.repositoryPlaceholder,
              allRepositories: filterMessages.allRepositories,
              regionLabel: filterMessages.regionLabel,
              regionPlaceholder: filterMessages.regionPlaceholder,
              allRegions: filterMessages.allRegions,
              workModeLabel: filterMessages.workModeLabel,
              workModePlaceholder: filterMessages.workModePlaceholder,
              seniorityLabel: filterMessages.seniorityLabel,
              seniorityPlaceholder: filterMessages.seniorityPlaceholder,
              employmentLabel: filterMessages.employmentLabel,
              employmentPlaceholder: filterMessages.employmentPlaceholder,
              technologyLabel: filterMessages.stackLabel,
              technologyPlaceholder: filterMessages.stackPlaceholder,
              technologyMatchLabel: filterMessages.technologyMatchLabel,
              technologyMatchAny: filterMessages.technologyMatchAny,
              technologyMatchAll: filterMessages.technologyMatchAll,
              languageLabel: filterMessages.languageLabel,
              languagePlaceholder: filterMessages.languagePlaceholder,
              otherTagsLabel: filterMessages.otherTagsLabel,
              otherTagsPlaceholder: filterMessages.otherTagsPlaceholder,
              noTagsSelected: filterMessages.noTagsSelected,
              authorLabel: filterMessages.authorLabel,
              authorPlaceholder: filterMessages.authorPlaceholder,
              noAuthorsSelected: filterMessages.noAuthorsSelected,
              removeFilter: filterMessages.removeFilter,
              sortLabel: filterMessages.sortLabel,
              sortPlaceholder: filterMessages.sortPlaceholder,
              sortRecent: filterMessages.sortRecent,
              sortOldest: filterMessages.sortOldest,
              sortRelevance: filterMessages.sortRelevance,
              sortUpdated: filterMessages.sortUpdated,
            }}
            onTagSelected={onToggleTag}
            onAuthorSelected={onToggleAuthor}
          />
        </div>

        <footer className="sticky bottom-0 flex flex-wrap items-center justify-between gap-2 border-t border-line bg-paper px-4 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-7">
          <Button
            type="button"
            variant="ghost"
            className="rounded-full px-2"
            onClick={() => {
              onClearFilters({ announce: false });
              setResetAnnouncement(messages.opportunities.feedback.filtersReset);
            }}
            disabled={activeFiltersCount === 0}
          >
            {filterMessages.reset}
          </Button>
          <p className="sr-only" aria-live="polite" aria-atomic="true">
            {resetAnnouncement}
          </p>
          {isLoading || hasLoadError || hasLoadMoreError ? (
            <div className="flex max-w-md flex-col items-stretch gap-3 sm:items-end">
              <p
                role={isLoading ? "status" : "alert"}
                aria-atomic="true"
                className="text-sm font-medium text-muted-foreground sm:text-right"
              >
                {isLoading
                  ? messages.opportunities.toolbar.loading
                  : hasLoadMoreError
                    ? messages.opportunities.feedback.partialLoadError
                    : messages.opportunities.feedback.loadError}
              </p>
              {!isLoading ? (
                <Button type="button" variant="secondary" onClick={() => onOpenChange(false)}>
                  {filterMessages.hide}
                </Button>
              ) : null}
            </div>
          ) : (
            <Button type="button" className="h-12 flex-1" onClick={() => onOpenChange(false)}>
              {formatTemplate(resultCount === 1 ? filterMessages.showResultOne : filterMessages.showResults, {
                count: resultCount.toLocaleString(locale),
              })}
            </Button>
          )}
        </footer>
      </div>
    </dialog>
  );
}
