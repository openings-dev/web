"use client";

import { localizedRegionName } from "@/lib/utils/localized-region-name";
import * as React from "react";
import { Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useI18n } from "@/components/providers/i18n-provider/use-i18n";
import type { StaticCommunityStatusItem } from "@/lib/opportunities/api-types";
import { StatusTelemetry } from "../status-telemetry";
import { StatusHistory } from "../status-history";
import { StatusSummary } from "./status-summary";
import { StatusSort, type StatusScreenProps } from "./types";

export function StatusScreen({ status, history }: StatusScreenProps): React.ReactNode {
  const { locale, messages } = useI18n();
  const copy = messages.statusPage;
  const formatter = React.useMemo(() => new Intl.DateTimeFormat(locale, {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "UTC",
  }), [locale]);
  const date = React.useCallback((value: string | null) =>
    value ? formatter.format(new Date(value)) : copy.unavailable, [copy.unavailable, formatter]);
  const [query, setQuery] = React.useState("");
  const [sort, setSort] = React.useState(StatusSort.Community);
  const sortLabels = {
    [StatusSort.Community]: copy.community,
    [StatusSort.State]: copy.state,
    [StatusSort.Sync]: copy.lastSync,
    [StatusSort.Jobs]: copy.openJobs,
    [StatusSort.Post]: copy.lastPost,
  };
  const visibleItems = React.useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase(locale);
    const items = status?.items.filter((item) => !normalized ||
      [
        item.name, item.repository, item.country, item.region,
        localizedRegionName(item.countryCode, locale),
        localizedRegionName(item.region, locale),
      ].join(" ").toLocaleLowerCase(locale).includes(normalized)) ?? [];
    const timestamp = (value: string | null) => Number.isFinite(Date.parse(value ?? "")) ? Date.parse(value ?? "") : -1;
    return [...items].sort((left, right) => {
      if (sort === StatusSort.State) return left.state.localeCompare(right.state) || left.repository.localeCompare(right.repository);
      if (sort === StatusSort.Sync) return timestamp(right.lastSuccessfulSyncAt) - timestamp(left.lastSuccessfulSyncAt) || left.repository.localeCompare(right.repository);
      if (sort === StatusSort.Jobs) return right.openOpportunities - left.openOpportunities || left.repository.localeCompare(right.repository);
      if (sort === StatusSort.Post) return timestamp(right.lastPostedAt) - timestamp(left.lastPostedAt) || left.repository.localeCompare(right.repository);
      return left.repository.localeCompare(right.repository);
    });
  }, [locale, query, sort, status]);
  const statusBadge = (item: StaticCommunityStatusItem) => (
    <Badge tone={item.state === "healthy" ? "positive" : item.state === "error" ? "warning" : "informational"}>
      {copy.states[item.state]}
    </Badge>
  );

  return (
    <section className="mx-auto w-full max-w-[83rem] px-5 pt-6.5 pb-16 sm:px-6 md:pt-11 lg:px-8">
      <StatusTelemetry health={!status ? "unavailable" : status.totals.errors > 0 ? "partial" : "healthy"} />
      <header className="mb-7 md:mb-9">
        <h1 className="font-display text-[1.9375rem]/[1.22] font-semibold tracking-[-0.036em] md:text-[2.875rem]/[1.15]">
          {copy.title}
        </h1>
        {status ? (
          <p className="mt-3 text-[0.9375rem]/[1.45] text-muted-foreground md:text-lg/[1.45]">
            {copy.generatedAt}{" "}
            <time dateTime={status.generatedAt}>
              {new Intl.DateTimeFormat(locale, {
                dateStyle: "long",
                timeStyle: "short",
                timeZone: "UTC",
              }).format(new Date(status.generatedAt))} UTC
            </time>
          </p>
        ) : null}
      </header>
      {!status ? (
        <p className="mt-10 rounded-card border border-line bg-surface-muted p-6 text-sm text-muted-foreground" role="alert">{copy.loadError}</p>
      ) : (
        <>
          <StatusSummary status={status} />

          <h2 className="font-display mt-14 border-t border-line pt-10 text-2xl font-semibold">
            {copy.communities} ({status.totals.communities.toLocaleString(locale)})
          </h2>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">{copy.description}</p>
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-[minmax(0,1fr)_minmax(15rem,35%)] md:items-end">
            <label className="grid min-w-0 gap-1.5 text-xs font-semibold text-muted-foreground">
              {copy.searchLabel}
              <span className="relative">
                <Search className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2" aria-hidden="true" />
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder={copy.searchPlaceholder}
                  className="min-h-13 w-full rounded-control border border-control bg-paper pr-3 pl-12 text-base font-normal text-foreground placeholder:text-muted-foreground"
                />
              </span>
            </label>
            <label className="grid min-w-0 gap-1.5 text-xs font-semibold text-muted-foreground">
              {copy.sortLabel}
              <select
                value={sort}
                onChange={(event) => {
                  const choice = Object.values(StatusSort).find((value) => value === event.target.value);
                  if (choice) setSort(choice);
                }}
                className="min-h-13 w-full min-w-0 rounded-control border border-control bg-paper px-3 text-[0.9375rem] text-foreground"
              >
                {Object.values(StatusSort).map((value) => (
                  <option key={value} value={value}>{sortLabels[value]}</option>
                ))}
              </select>
            </label>
          </div>
          <p className="mt-3 text-xs text-muted-foreground" role="status">{visibleItems.length.toLocaleString(locale)} {visibleItems.length === 1 ? copy.community : copy.communities}</p>
          <div className="mt-4 hidden overflow-x-auto rounded-card border border-line bg-paper lg:block">
            <table className="w-full min-w-[52rem] border-collapse text-left text-sm">
              <thead className="bg-surface-muted text-xs text-muted-foreground">
                <tr>{[copy.community, copy.state, copy.lastSync, copy.openJobs, copy.lastPost].map((label) => <th key={label} className="px-4 py-3 font-semibold">{label}</th>)}</tr>
              </thead>
              <tbody>
                {visibleItems.map((item) => (
                  <tr key={item.repository} className="border-t border-line">
                    <td className="px-4 py-3"><a href={item.repositoryUrl} target="_blank" rel="noreferrer" className="font-medium text-primary-deep hover:underline">{item.repository}</a></td>
                    <td className="px-4 py-3">{statusBadge(item)}</td>
                    <td className="px-4 py-3 text-muted-foreground">{date(item.lastSuccessfulSyncAt)}</td>
                    <td className="px-4 py-3 font-medium">{item.openOpportunities.toLocaleString(locale)}</td>
                    <td className="px-4 py-3 text-muted-foreground">{date(item.lastPostedAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ul className="mt-4 grid gap-3 lg:hidden">
            {visibleItems.map((item) => (
              <li key={item.repository} className="min-w-0 rounded-card border border-line bg-paper p-4 [overflow-wrap:anywhere]">
                <a href={item.repositoryUrl} target="_blank" rel="noreferrer" className="font-semibold text-primary-deep hover:underline">{item.repository}</a>
                <dl className="mt-4 grid gap-3 text-sm">
                  {[
                    [copy.state, statusBadge(item)],
                    [copy.lastSync, date(item.lastSuccessfulSyncAt)],
                    [copy.openJobs, item.openOpportunities.toLocaleString(locale)],
                    [copy.lastPost, date(item.lastPostedAt)],
                  ].map(([label, value]) => (
                    <div key={String(label)} className="grid grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] gap-3 border-t border-line pt-3 first:border-0 first:pt-0">
                      <dt className="text-xs font-semibold text-muted-foreground">{label}</dt>
                      <dd className="min-w-0 text-foreground">{value}</dd>
                    </div>
                  ))}
                </dl>
              </li>
            ))}
          </ul>
          <StatusHistory history={history} locale={locale} copy={copy.history} />
        </>
      )}
    </section>
  );
}
