"use client";

import Link from "next/link";
import { Bookmark, BookmarkCheck, ChevronRight, ExternalLink, MoveLeft, X } from "lucide-react";
import { localizedEntryPath } from "@/lib/navigation/localized-routes";
import { useI18n } from "@/components/providers/i18n-provider/use-i18n";
import { Button } from "@/components/ui/button";
import { Wordmark } from "@/components/brand/wordmark";
import { WordmarkSize } from "@/components/brand/wordmark/types";
import { DrawerAction } from "@/app/opportunities/_components/opportunities-screen/opportunity-drawer/drawer-action";
import { DrawerIdentities } from "@/app/opportunities/_components/opportunities-screen/opportunity-drawer/drawer-identities";
import { DrawerMetadata } from "@/app/opportunities/_components/opportunities-screen/opportunity-drawer/drawer-metadata";
import { DrawerTags } from "@/app/opportunities/_components/opportunities-screen/opportunity-drawer/drawer-tags";
import { formatTemplate } from "@/lib/utils/format-template";
import { buildOpportunityReportMailto } from "@/lib/opportunities/report-problem";
import { readCandidateState, updateCandidateState } from "@/lib/opportunities/local-candidate-state";
import * as React from "react";
import { cn } from "@/lib/utils/tailwind";
import { trackProductEvent } from "@/lib/telemetry";
import { buildOpportunityTrustSummary } from "@/lib/opportunities/trust";
import { DETAIL_COPY } from "./copy";
import { getJobFacts } from "./facts";
import { DataConfidence } from "./data-confidence";
import { SimilarOpportunities } from "./similar-opportunities";
import {
  JobFeedback,
  OpportunityDetailsMode,
  type OpportunityDetailsProps,
} from "./types";

const viewedJobs = new Set<string>();

function ageBucket(item: OpportunityDetailsProps["item"]) {
  const age = item.freshness?.ageDays ?? Math.max(0, Math.floor(
    (Date.now() - Date.parse(item.createdAt)) / (24 * 60 * 60 * 1000),
  ));
  if (age <= 7) return "0-7" as const;
  if (age <= 30) return "8-30" as const;
  if (age <= 90) return "31-90" as const;
  return "91+" as const;
}

function savedCountBucket(count: number) {
  if (count === 0) return "0" as const;
  if (count <= 5) return "1-5" as const;
  if (count <= 20) return "6-20" as const;
  return "21+" as const;
}

export function OpportunityDetails({
  item,
  shareUrl,
  mode = OpportunityDetailsMode.Dialog,
  hideCommunityIdentity = false,
  hideAuthorIdentity = false,
  onClose,
  onCommunitySelect,
  onAuthorSelect,
  communityHref,
  authorHref,
  specimenMode = false,
  isSaved,
  onToggleSaved,
  trustSummary,
  similarItems = [],
}: OpportunityDetailsProps): React.ReactNode {
  const { locale, messages } = useI18n();
  const copy = messages.opportunities.card;
  const text = DETAIL_COPY[locale];
  const facts = getJobFacts(item, locale);
  const [showSource, setShowSource] = React.useState(false);
  const [feedback, setFeedback] = React.useState<JobFeedback | null>(null);
  const [feedbackFocused, setFeedbackFocused] = React.useState(false);
  const sourceButton = React.useRef<HTMLButtonElement>(null);
  const [localSaved, setLocalSaved] = React.useState(false);
  const sourceCount = item.deduplication?.sourceCount ?? item.sources?.length ?? 1;
  const confidence = trustSummary ?? buildOpportunityTrustSummary(item, null);
  React.useEffect(() => {
    if (specimenMode || viewedJobs.has(item.id)) return;
    viewedJobs.add(item.id);
    trackProductEvent("Job Viewed", {
      jobId: item.id,
      age: ageBucket(item),
      sourceCount,
    });
  }, [item, sourceCount, specimenMode]);
  React.useEffect(() => {
    if (isSaved !== undefined) return;
    let active = true;
    queueMicrotask(() => {
      if (active) setLocalSaved(Boolean(readCandidateState().saved[item.id]));
    });
    return () => { active = false; };
  }, [isSaved, item.id]);
  const saved = isSaved ?? localSaved;
  React.useEffect(() => {
    if (!feedback || feedbackFocused) return;
    const timer = window.setTimeout(() => setFeedback(null), 8000);
    return () => window.clearTimeout(timer);
  }, [feedback, feedbackFocused]);

  const handleToggleSaved = () => {
    setFeedback(saved ? null : JobFeedback.Saved);
    setFeedbackFocused(false);
    const stored = readCandidateState();
    const currentlySaved = Boolean(stored.saved[item.id]);
    const nextSavedCount = Math.max(
      0,
      Object.keys(stored.saved).length + (currentlySaved ? -1 : 1),
    );
    if (onToggleSaved) {
      onToggleSaved(item.id);
    } else {
      const nextSaved = !localSaved;
      setLocalSaved(nextSaved);
      updateCandidateState((state) => {
        const next = { ...state.saved };
        if (nextSaved) next[item.id] = new Date().toISOString();
        else delete next[item.id];
        return { ...state, saved: next };
      });
    }
    trackProductEvent("Job Saved", {
      jobId: item.id,
      savedCount: savedCountBucket(nextSavedCount),
    });
  };
  const handleOpenOriginal = () => {
    trackProductEvent("Original Listing Opened", {
      jobId: item.id,
      sourceCount,
    });
  };
  const isDialog = mode === OpportunityDetailsMode.Dialog;
  const Heading = isDialog ? "h2" : "h1";
  const Subheading = isDialog ? "h3" : "h2";
  const jobsHref = localizedEntryPath("/opportunities", locale);
  const dateFormatter = new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeZone: "UTC" });
  const postedAt = formatTemplate(copy.postedAt, {
    date: dateFormatter.format(new Date(item.createdAt)),
  });
  // Public factual records use the same generated list of tags for both
  // description and excerpt. Those fields already appear in the metadata.
  const description = item.description && item.description !== item.excerpt
    ? item.description
    : facts.location ? copy.dataConfidence.originalAuthority : text.checkLocation;
  const reportHref = (reason: string) => buildOpportunityReportMailto({
    title: `${copy.reportProblem} (${item.id})`,
    canonicalUrl: shareUrl,
    primarySourceUrl: item.url,
    prompt: reason,
    categories: [],
  }).replaceAll("+", "%20");
  const SaveIcon = saved ? BookmarkCheck : Bookmark;
  const saveButton = (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      className="border-0 text-primary-deep lg:size-[3.375rem] lg:border lg:border-control [&_svg]:size-5"
      disabled={specimenMode}
      aria-label={saved ? copy.unsave : copy.save}
      aria-pressed={saved}
      onClick={handleToggleSaved}
    >
      <SaveIcon aria-hidden="true" />
    </Button>
  );
  const actions = (
    <DrawerAction
      title={item.title}
      actionsLabel={copy.actions}
      closeActionsLabel={copy.closeActions}
      shareUrl={shareUrl}
      inert={specimenMode}
      reportReasons={[
        copy.reportCategories.closed,
        text.incorrect,
        text.brokenLink,
        copy.reportCategories.duplicate,
        copy.reportCategories.location,
        copy.reportCategories.content,
        copy.requestRemoval,
      ]}
      reportHref={reportHref}
      isSaved={saved}
      onToggleSaved={handleToggleSaved}
      onShowSource={() => setShowSource(true)}
      onShareFeedback={setFeedback}
    />
  );

  return (
    <>
      <article
        data-job-details
        className={cn(
          "flex min-h-0 flex-col bg-paper text-foreground [overflow-wrap:anywhere]",
          isDialog ? "h-full" : "mx-auto w-full max-w-3xl sm:my-8 sm:rounded-panel sm:border sm:border-line",
        )}
      >
        {isDialog ? (
          <header className="mx-5 flex min-h-20 shrink-0 items-center gap-1 border-b border-line pt-[env(safe-area-inset-top)] sm:mx-8">
            {specimenMode ? (
              <Wordmark size={WordmarkSize.Compact} className="mr-auto h-5 sm:h-7" />
            ) : (
              <p className="mr-auto hidden text-product-body font-semibold text-primary-deep lg:block">
                {copy.detailsTitle}
              </p>
            )}
            {onClose ? (
              <Button
                type="button"
                variant="ghost"
                data-detail-close=""
                onClick={onClose}
                aria-label={copy.closeDetails}
                className={cn(
                  "h-auto min-w-11 border-0 px-0 text-[length:0.9375rem] leading-snug whitespace-normal text-primary-deep [&_svg]:size-5",
                  specimenMode ? "order-last" : "mr-auto justify-start text-left lg:order-last lg:mr-0 lg:justify-center",
                )}
              >
                {!specimenMode ? (
                  <span className="inline-flex items-center gap-3 lg:hidden">
                    <MoveLeft aria-hidden="true" />{text.back}
                  </span>
                ) : null}
                <X className={cn("text-foreground", !specimenMode && "hidden lg:block")} aria-hidden="true" />
              </Button>
            ) : null}
            {actions}
            <div className="lg:hidden">{saveButton}</div>
          </header>
        ) : null}

        {!isDialog ? (
          <div className="mx-5 flex min-h-20 items-center gap-1 border-b border-line sm:mx-8">
            <Link href={jobsHref} className="mr-auto inline-flex min-h-11 items-center gap-3 text-product-body font-semibold text-primary-deep hover:underline">
              <MoveLeft className="size-5 shrink-0" aria-hidden="true" />{text.back}
            </Link>
            {actions}
            <div className="lg:hidden">{saveButton}</div>
          </div>
        ) : null}

        <div className={cn("min-h-0 flex-1 px-5 pt-6 pb-8 sm:px-8", isDialog && "overflow-y-auto overscroll-contain")}>
          <DrawerIdentities
            item={item}
            hideCommunityIdentity={hideCommunityIdentity}
            hideAuthorIdentity={hideAuthorIdentity}
            onCommunitySelect={onCommunitySelect}
            onAuthorSelect={onAuthorSelect}
            communityHref={communityHref}
            authorHref={authorHref}
            communityActionLabel={formatTemplate(copy.showCommunityJobs, {
              name: item.community.name || item.repository,
            })}
            authorActionLabel={formatTemplate(copy.showAuthorJobs, {
              handle: item.author.handle,
            })}
          />
          <Heading className="font-display mt-4 text-[1.9375rem] leading-[1.14] font-semibold tracking-[-0.036em] sm:text-[2.375rem]">
            {item.title}
          </Heading>
          {item.companyName && item.companyName !== item.community.name ? (
            <p className="mt-2 text-base text-muted-foreground">{item.companyName}</p>
          ) : null}
          <DrawerMetadata facts={facts} />
          <DrawerTags facts={facts} />
          {confidence.stale ? (
            <p className="mt-4 rounded-control bg-warning px-4 py-3 text-sm text-warning-foreground">
              {confidence.incomplete ? copy.dataConfidence.incompleteWarning : copy.dataConfidence.staleWarning}
            </p>
          ) : null}

          <div className="mt-9 border-t border-line pt-5">
            {showSource ? (
              <DataConfidence
                item={item}
                summary={confidence}
                facts={facts}
                locale={locale}
                copy={copy.dataConfidence}
                updatedAt={formatTemplate(copy.updatedAt, { date: dateFormatter.format(new Date(item.updatedAt)) })}
                isDialog={isDialog}
                refreshVerification={!trustSummary && !specimenMode}
                onBack={() => {
                  setShowSource(false);
                  window.requestAnimationFrame(() => sourceButton.current?.focus());
                }}
              />
            ) : (
              <>
                <Subheading className="text-lg font-semibold">{text.about}</Subheading>
                {specimenMode ? (
                  <p className="mt-3 font-mono text-sm text-primary-deep">{item.repository}</p>
                ) : (
                  <a href={item.repositoryUrl} target="_blank" rel="noreferrer" className="mt-1 inline-flex min-h-11 items-center gap-2 font-mono text-sm text-primary-deep underline-offset-4 hover:underline">
                    {item.repository}<ExternalLink className="size-4 shrink-0" aria-hidden="true" />
                  </a>
                )}
                <p className="text-product-body text-muted-foreground">
                  <time dateTime={item.createdAt}>{postedAt}</time>
                  {sourceCount > 1 ? (
                    <span> · {formatTemplate(copy.sourcesCount, { count: sourceCount })}</span>
                  ) : null}
                </p>
                <p className="mt-5 text-product-body leading-6 text-muted-foreground sm:text-base">
                  {description}
                </p>
                <button
                  type="button"
                  ref={sourceButton}
                  className="mt-4 inline-flex min-h-11 items-center gap-2 text-left text-product-body font-semibold text-primary-deep underline-offset-4 hover:underline"
                  onClick={() => setShowSource(true)}
                >
                  {text.source}<ChevronRight className="size-4 shrink-0" aria-hidden="true" />
                </button>
              </>
            )}
          </div>
        </div>

        <footer className={cn(
          "shrink-0 border-t border-line bg-paper px-5 pt-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:px-8 lg:pb-8",
          !isDialog && "sticky bottom-0 sm:rounded-b-panel",
        )}>
          <div role="status" aria-live="polite" aria-atomic="true">
            {feedback && (feedback !== JobFeedback.Saved || saved) ? (
              <div
                className="focus-context-inverse mb-4 flex flex-wrap items-center gap-x-3 rounded-control bg-night px-4 py-1.5 text-sm font-semibold text-night-foreground"
                onFocus={() => setFeedbackFocused(true)}
                onBlur={() => setFeedbackFocused(false)}
              >
                <span className="mr-auto inline-flex min-h-11 items-center gap-2">
                  {feedback === JobFeedback.Saved ? <BookmarkCheck className="size-5 text-primary" aria-hidden="true" /> : null}
                  {feedback === JobFeedback.Saved ? text.saved : copy[feedback]}
                </span>
                {feedback === JobFeedback.Saved ? (
                  <>
                    <Link href={`${jobsHref}?saved=true`} className="inline-flex min-h-11 items-center text-primary hover:underline">
                      {text.viewSaved}
                    </Link>
                    <button type="button" className="min-h-11 text-primary hover:underline" onClick={handleToggleSaved}>
                      {text.undo}
                    </button>
                  </>
                ) : null}
              </div>
            ) : null}
          </div>
          <div className="flex items-center gap-4">
            {specimenMode ? (
              <Button type="button" size="lg" className="flex-1" disabled>
                <ExternalLink aria-hidden="true" />{copy.openOriginal}
              </Button>
            ) : (
              <Button asChild size="lg" className="h-auto min-h-[3.375rem] flex-1 px-3 py-3 text-center text-[length:0.9375rem] leading-snug whitespace-normal [&_svg]:size-5">
                <a href={item.url} target="_blank" rel="noreferrer" onClick={handleOpenOriginal}>
                  <ExternalLink aria-hidden="true" />{copy.openOriginal}
                </a>
              </Button>
            )}
            <div className="hidden lg:block">{saveButton}</div>
          </div>
        </footer>
      </article>

      {!isDialog ? <SimilarOpportunities items={similarItems} copy={copy.similar} /> : null}
    </>
  );
}
