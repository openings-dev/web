"use client";

import { localizedRegionName } from "@/lib/utils/localized-region-name";
import * as React from "react";
import { Globe, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { formatTemplate } from "@/lib/utils/format-template";
import { ALL_FILTER_VALUE } from "../types";
import type { LocationFiltersPanelProps } from "./types";

export function LocationFiltersPanel({
  locale,
  filtersMessages,
  state,
  regions,
  countries,
  onRegionChange,
  onCountryChange,
}: LocationFiltersPanelProps): React.ReactNode {
  const titleId = React.useId();
  const dialog = React.useRef<HTMLDialogElement>(null);
  const selected = [state.country, state.region].filter((value) => value !== ALL_FILTER_VALUE);
  const label = selected.length ? selected.map((value) => localizedRegionName(value, locale)).join(", ") : filtersMessages.allCountries;
  const fields = [
    {
      id: "directory-country",
      label: filtersMessages.country,
      all: filtersMessages.allCountries,
      options: countries,
      value: state.country,
      change: onCountryChange,
    },
    {
      id: "directory-region",
      label: filtersMessages.region,
      all: filtersMessages.allRegions,
      options: regions,
      value: state.region,
      change: onRegionChange,
    },
  ];

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        aria-label={`${filtersMessages.title}, ${label}`}
        title={label}
        onClick={() => dialog.current?.showModal()}
        data-filtered={selected.length > 0}
        className="flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-control text-[0.9375rem] font-semibold text-muted-foreground transition-colors hover:bg-surface-muted data-[filtered=true]:bg-primary-soft data-[filtered=true]:text-primary-deep md:min-h-13 md:w-full md:border md:border-control md:bg-paper md:px-3 md:text-foreground"
      >
        <Globe className="size-4.5 shrink-0" aria-hidden="true" />
        <span className="hidden truncate md:block">{label}</span>
      </button>
      <dialog
        ref={dialog}
        aria-labelledby={titleId}
        className="m-auto max-h-[calc(100dvh-2rem)] w-[min(25rem,calc(100%-2rem))] rounded-floating bg-paper text-foreground shadow-floating-lg backdrop:bg-overlay"
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <form method="dialog" className="grid gap-5 p-5 sm:p-6">
          <header className="flex items-center justify-between gap-2">
            <h2 id={titleId} className="font-display text-xl font-semibold">
              {filtersMessages.title}
            </h2>
            <Button type="submit" variant="ghost" size="icon" aria-label={filtersMessages.hide}>
              <X aria-hidden="true" />
            </Button>
          </header>
          {fields.map((field) => (
            <Field key={field.id} label={field.label} controlId={field.id} className="min-w-0">
              <select
                value={field.value}
                className="min-h-12 w-full min-w-0 rounded-control border border-control bg-surface px-3 text-base font-medium text-foreground hover:bg-surface-muted"
                onChange={(event) => field.change(event.target.value)}
              >
                <option value={ALL_FILTER_VALUE}>{field.all}</option>
                {field.options.map((entry) => (
                  <option key={entry.value} value={entry.value}>
                    {formatTemplate(filtersMessages.optionWithCount, {
                      label: localizedRegionName(entry.value, locale),
                      count: entry.count.toLocaleString(locale),
                    })}
                  </option>
                ))}
              </select>
            </Field>
          ))}
        </form>
      </dialog>
    </>
  );
}
