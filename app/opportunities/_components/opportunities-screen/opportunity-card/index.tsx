"use client";

import * as React from "react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { localizedEntryPath } from "@/lib/navigation/localized-routes";
import { getJobFacts } from "../../opportunity-details/facts";
import { DETAIL_COPY } from "../../opportunity-details/copy";
import { Bookmark, Columns3 } from "lucide-react";
import { useI18n } from "@/components/providers/i18n-provider/use-i18n";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils/tailwind";
import { formatTemplate } from "@/lib/utils/format-template";
import { opportunityCardStyles } from "@/app/opportunities/_components/opportunities-screen/styles";
import { type OpportunityCardProps } from "@/app/opportunities/_components/opportunities-screen/types";
import { OpportunityCardFooter } from "./opportunity-card-footer";
import { OpportunityCardHeader } from "./opportunity-card-header";
import { OpportunityCardMeta } from "./opportunity-card-meta";
import { getOpportunityDetailsElementIds } from "./trigger-contract";

export function OpportunityCard({
  item,
  viewMode,
  isSelected,
  onSelectOpportunity,
  onCommunitySelect,
  onAuthorSelect,
  hideCommunityIdentity,
  hideAuthorIdentity,
  savedIds,
  comparisonIds,
  previousVisitAt,
  viewedIds,
  onToggleSaved,
  onToggleComparison,
}: OpportunityCardProps): React.ReactNode {
  const { locale, messages } = useI18n();
  const cardMessages = messages.opportunities.card;
  const dateFormatter = React.useMemo(
    () =>
      new Intl.DateTimeFormat(locale, {
        dateStyle: "medium",
        timeZone: "UTC",
      }),
    [locale],
  );
  const showCommunity = !hideCommunityIdentity;
  const router = useRouter();
  const facts = getJobFacts(item, locale);
  const dateLabel = dateFormatter.format(new Date(item.createdAt));
  const copy = DETAIL_COPY[locale];
  const titleId = React.useId();
  const detailsElementIds = getOpportunityDetailsElementIds(item.id);
  const isSaved = savedIds.has(item.id);
  const isCompared = comparisonIds.has(item.id);
  const isNew = Boolean(
    previousVisitAt && !viewedIds.has(item.id) && Date.parse(item.createdAt) > Date.parse(previousVisitAt),
  );
  const handleCommunityClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    event.preventDefault();
    onCommunitySelect(item.repository);
  };

  return (
    <article
      className={cn(opportunityCardStyles({ viewMode, selected: isSelected }))}
      aria-labelledby={titleId}
    >
      <button
        type="button"
        data-opportunity-trigger={item.id}
        className="absolute inset-0 z-10 rounded-card focus-visible:outline-none"
        aria-label={formatTemplate(cardMessages.openDetailsAriaLabel, {
          title: item.title,
        })}
        aria-expanded={isSelected}
        aria-controls={detailsElementIds.dialog}
        onClick={() => onSelectOpportunity(item)}
      />
      <div className="pointer-events-none relative flex h-full min-w-0 flex-col">
        <div className="flex min-w-0 items-start justify-between gap-3">
          <OpportunityCardHeader title={item.title} titleId={titleId} />
          <div className="pointer-events-auto relative z-20 -mt-2 -mr-2 -mb-2 flex shrink-0 items-center text-primary-deep">
            <time
              dateTime={item.createdAt}
              className="mr-3 hidden text-sm text-muted-foreground @3xl/card:block"
            >
              {dateLabel}
            </time>
            <button
              type="button"
              className="hidden size-11 items-center justify-center rounded-full hover:bg-surface-muted focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-40 aria-pressed:bg-primary-soft lg:flex"
              aria-label={isCompared ? cardMessages.removeFromComparison : cardMessages.addToComparison}
              aria-pressed={isCompared}
              disabled={!isCompared && comparisonIds.size >= 3}
              onClick={() => onToggleComparison(item)}
            >
              <Columns3 className="size-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              className="inline-flex size-11 items-center justify-center rounded-full hover:bg-surface-muted focus-visible:ring-2 focus-visible:ring-ring"
              aria-label={isSaved ? cardMessages.unsave : cardMessages.save}
              aria-pressed={isSaved}
              onClick={() => {
                onToggleSaved(item.id);
                if (isSaved) {
                  toast.dismiss(item.id);
                  return;
                }
                toast.success(copy.saved, {
                  id: item.id,
                  action: {
                    label: copy.viewSaved,
                    onClick: () => router.push(localizedEntryPath("/opportunities", locale) + "?saved=true"),
                  },
                  cancel: { label: copy.undo, onClick: () => onToggleSaved(item.id) },
                });
              }}
            >
              <Bookmark className="size-5" fill={isSaved ? "currentColor" : "none"} aria-hidden="true" />
            </button>
          </div>
        </div>
        <div className="my-1 flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
          {showCommunity && (
            <button
              type="button"
              onClick={handleCommunityClick}
              aria-label={formatTemplate(cardMessages.showCommunityJobs, {
                name: item.community.name || item.repository,
              })}
              className="pointer-events-auto relative z-20 inline-flex min-h-11 max-w-full min-w-0 items-center gap-2 rounded-control font-medium hover:text-primary-deep focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Avatar
                src={item.community.avatarUrl}
                fallback={item.community.name || item.repository}
                width={24}
                height={24}
                className="size-6 text-xs"
              />
              <span className="truncate">{item.community.name || item.repository}</span>
            </button>
          )}
          {item.companyName && item.companyName !== item.community.name && (
            <span className="truncate font-medium">{item.companyName}</span>
          )}
          {!hideAuthorIdentity && (
            <button
              type="button"
              onClick={() => onAuthorSelect(item.author.handle)}
              aria-label={formatTemplate(cardMessages.showAuthorJobs, { handle: item.author.handle })}
              className={cn(
                "pointer-events-auto relative z-20 min-h-11 max-w-full truncate rounded-control hover:text-primary-deep focus-visible:ring-2 focus-visible:ring-ring",
                showCommunity && "hidden @2xl/card:block",
              )}
            >
              @{item.author.handle}
            </button>
          )}
          {isNew && (
            <Badge tone="positive" size="compact">
              {cardMessages.newBadge}
            </Badge>
          )}
          {item.freshness?.status === "stale" && (
            <Badge tone="neutral" size="compact">
              {cardMessages.oldBadge}
            </Badge>
          )}
          {(item.sources?.length ?? 0) > 1 && (
            <Badge tone="informational" size="compact">
              {formatTemplate(cardMessages.sourcesCount, { count: item.sources?.length ?? 1 })}
            </Badge>
          )}
        </div>
        <div className="mt-auto flex min-w-0 flex-wrap items-center gap-x-4 gap-y-3">
          <OpportunityCardMeta
            location={facts.location}
            workModels={facts.workModels}
            seniority={facts.seniority}
          />
          <OpportunityCardFooter
            stack={facts.stack}
            dateLabel={dateLabel}
            detailsLabel={cardMessages.viewDetails}
          />
        </div>
      </div>
    </article>
  );
}
