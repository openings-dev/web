import * as React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils/tailwind";
import { Bell, BellRing, Bookmark, X } from "lucide-react";
import { toast } from "sonner";
import { useI18n } from "@/components/providers/i18n-provider/use-i18n";
import { Button } from "@/components/ui/button";
import { localizedEntryPath } from "@/lib/navigation/localized-routes";
import { DEFAULT_FILTERS } from "../controller/defaults";
import { buildSearchParamsFromFilters } from "../controller/url-filters";
import { useActiveCriteria } from "../controller/use-active-criteria";
import { ShareDiscovery } from "../share-discovery";

import type { OpportunitiesScreenHeaderProps } from "./types";

export function OpportunitiesScreenHeader({ controller }: OpportunitiesScreenHeaderProps): React.ReactNode {
  const { messages, locale } = useI18n();
  const { workspace: copy, discovery, newForYou } = messages.opportunities;
  const dialog = React.useRef<HTMLDialogElement>(null);
  const { normalizedFilters: filters, followedSearch, followSearch, options } = controller;
  const criteria = useActiveCriteria(filters, options).filter(
    ({ kind }) => kind !== "saved" && kind !== "new" && kind !== "sort",
  );
  const query = buildSearchParamsFromFilters({
    ...filters,
    savedOnly: false,
    newOnly: false,
    page: 1,
    viewMode: DEFAULT_FILTERS.viewMode,
    sortOrder: DEFAULT_FILTERS.sortOrder,
    itemsPerPage: DEFAULT_FILTERS.itemsPerPage,
  }).toString();
  const isFollowing = followedSearch === query;
  const jobs = localizedEntryPath("/opportunities", locale);
  const title = filters.savedOnly
    ? discovery.saved
    : filters.newOnly
      ? newForYou.title
      : messages.header.nav.discover;

  function save(next: string | null) {
    if (!followSearch(next)) {
      dialog.current?.close();
      toast.error(copy.storageError);
      return;
    }
    dialog.current?.close();
    toast.success(next === null ? copy.stopped : copy.success);
  }

  return (
    <header
      className={cn(
        "flex flex-wrap items-center justify-between gap-x-4 gap-y-2",
        controller.isDetailsOpen && "lg:sr-only",
      )}
      inert={controller.isDetailsOpen}
    >
      <div className="flex min-w-0 items-baseline gap-8">
        <h1 className="font-display text-[1.875rem] leading-tight font-semibold tracking-[-0.035em] text-foreground md:text-[2.8125rem]">
          {title}
        </h1>
        {!filters.savedOnly && !filters.newOnly && (
          <p className="hidden text-base text-muted-foreground lg:block">{copy.subtitle}</p>
        )}
      </div>
      <div className="flex items-center gap-1 sm:gap-3">
        {filters.savedOnly || filters.newOnly ? (
          <Button variant="outline" className="rounded-full" onClick={() => controller.handleClearFilters()}>
            {copy.showAll}
          </Button>
        ) : (
          <div className="hidden md:flex">
            <ShareDiscovery />
          </div>
        )}
        {!filters.savedOnly && (
          <Button
            type="button"
            variant="ghost"
            aria-haspopup="dialog"
            className="size-11 rounded-full p-0 text-primary-deep md:w-auto md:bg-primary-soft md:px-5 md:hover:bg-primary/30"
            onClick={() => dialog.current?.showModal()}
          >
            {isFollowing ? <BellRing aria-hidden="true" /> : <Bell aria-hidden="true" />}
            <span className="sr-only md:not-sr-only">{isFollowing ? copy.following : copy.follow}</span>
          </Button>
        )}
        {!filters.newOnly && !filters.savedOnly && (
          <Button asChild size="icon" variant="ghost" className="text-primary-deep md:hidden">
            <Link aria-label={discovery.saved} href={jobs + "?saved=true"}>
              <Bookmark aria-hidden="true" />
            </Link>
          </Button>
        )}
      </div>
      <dialog
        ref={dialog}
        aria-labelledby="follow-search-title"
        className="fixed inset-0 m-auto max-h-[90dvh] w-[min(30rem,calc(100%-2rem))] overflow-y-auto rounded-card border border-line bg-paper p-5 text-foreground shadow-floating-lg backdrop:bg-overlay sm:p-7"
      >
        <div className="mb-5 flex items-center justify-between">
          <h2 id="follow-search-title" className="text-2xl font-semibold">
            {copy.followTitle}
          </h2>
          <Button
            variant="ghost"
            size="icon"
            aria-label={messages.designSystem.actions.close}
            onClick={() => dialog.current?.close()}
          >
            <X aria-hidden="true" />
          </Button>
        </div>
        <div className="mb-4 flex flex-wrap gap-2">
          {criteria.length ? (
            criteria.map(({ id, label }) => (
              <span
                className="max-w-full truncate rounded-full bg-primary-soft px-3 py-2 text-sm font-semibold text-primary-deep"
                key={id}
              >
                {label}
              </span>
            ))
          ) : (
            <strong>{copy.allJobs}</strong>
          )}
        </div>
        <p className="text-sm leading-6 text-muted-foreground">
          {newForYou.description} {newForYou.localNote}
        </p>
        <div className="mt-5 grid gap-2">
          {!isFollowing && (
            <Button onClick={() => save(query)}>
              <Bell aria-hidden="true" />
              {followedSearch === null ? copy.follow : copy.update}
            </Button>
          )}
          {followedSearch !== null && (
            <Button asChild variant={isFollowing ? "default" : "outline"}>
              <Link onClick={() => dialog.current?.close()} href={jobs + "?new=true&follow=true"}>
                {newForYou.action}
              </Link>
            </Button>
          )}
          <Button
            variant="outline"
            onClick={() => {
              dialog.current?.close();
              controller.setFiltersModalOpen(true);
            }}
          >
            {copy.edit}
          </Button>
          <div className="grid md:hidden">
            <ShareDiscovery />
          </div>
          {followedSearch !== null && (
            <Button variant="ghost" onClick={() => save(null)}>
              {copy.stop}
            </Button>
          )}
        </div>
      </dialog>
    </header>
  );
}
