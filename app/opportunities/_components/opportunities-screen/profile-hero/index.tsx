"use client";

import { localizedRegionName } from "@/lib/utils/localized-region-name";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Share2 } from "lucide-react";
import { toast } from "sonner";
import { useI18n } from "@/components/providers/i18n-provider/use-i18n";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";
import { PUBLIC_ROUTES } from "@/lib/navigation/routes";
import { buildShareableProfilePresentation } from "@/app/opportunities/_components/opportunities-screen/controller/profile-header";
import { ShareableProfileKind } from "@/app/opportunities/_components/opportunities-screen/types";
import { formatTemplate } from "@/lib/utils/format-template";
import { resolvePublicSiteUrl } from "@/lib/metadata/site-metadata";
import type { ProfileHeroProps } from "./types";

function isAbortError(error: unknown) {
  return error instanceof DOMException && error.name === "AbortError";
}

export function ProfileHero({
  source,
  headingLevel = 1,
  specimenMode = false,
}: ProfileHeroProps): React.ReactNode {
  const { locale, messages } = useI18n();
  const copy = messages.profiles;
  const profile = buildShareableProfilePresentation(source, copy);
  const isCommunity = profile.kind === ShareableProfileKind.Community;
  const title = isCommunity
    ? copy.communityEyebrow
    : copy.publisherEyebrow;
  const opportunitySummary = profile.opportunityCount === 1
    ? copy.openRoleSingular
    : copy.openRolesPlural;
  const locationSummary = localizedRegionName(
    profile.location?.country || profile.location?.region || "",
    locale,
  );
  const latestActivityDate = profile.latestActivity
    ? new Date(profile.latestActivity)
    : null;
  const latestActivitySummary = latestActivityDate
    ? new Intl.DateTimeFormat(locale, {
        dateStyle: "medium",
        timeZone: "UTC",
      }).format(latestActivityDate)
    : null;
  const shareText = formatTemplate(
    isCommunity ? copy.shareCommunityText : copy.sharePublisherText,
    isCommunity
      ? { name: profile.displayName }
      : { handle: profile.handle },
  );

  const copyCanonicalUrl = async (canonicalUrl: string) => {
    await navigator.clipboard.writeText(canonicalUrl);
    toast.success(copy.shareCopied);
  };

  const handleShare = async () => {
    const canonicalUrl = resolvePublicSiteUrl(profile.canonicalPath);

    if (navigator.share) {
      try {
        await navigator.share({
          title: profile.displayName,
          text: shareText,
          url: canonicalUrl,
        });
        toast.success(copy.shareShared);
        return;
      } catch (error) {
        if (isAbortError(error)) return;
      }
    }

    try {
      await copyCanonicalUrl(canonicalUrl);
    } catch {
      toast.error(copy.shareFailed);
    }
  };
  const Heading = headingLevel === 3 ? "h3" : "h1";
  const directory = isCommunity
    ? { href: PUBLIC_ROUTES.communities, label: messages.header.nav.communities }
    : { href: PUBLIC_ROUTES.authors, label: messages.header.nav.authors };
  const sourceLabel = isCommunity
    ? copy.openCommunityOnGitHub
    : copy.openPublisherOnGitHub;
  const count = (
    <>
      {profile.opportunityCount.toLocaleString(locale)} {opportunitySummary}
    </>
  );

  return (
    <section className="mx-auto w-full max-w-[83rem] px-5 pt-3.5 sm:px-6 md:pt-8 lg:px-8">
      {!specimenMode ? (
        <Link
          href={directory.href}
          className="inline-flex min-h-11 items-center gap-2.5 rounded-control text-[0.9375rem] font-semibold text-primary-deep underline-offset-4 hover:underline"
        >
          <ArrowLeft className="size-4.5" aria-hidden="true" />
          {directory.label}
        </Link>
      ) : null}
      <Heading className="font-display mt-3 text-[1.9375rem]/[1.22] font-semibold tracking-[-0.036em] md:mt-5 md:text-[2.875rem]/[1.15]">
        {title}
        <span className="sr-only"> {profile.displayName}</span>
      </Heading>

      <div className="mt-8 grid min-h-[12.75rem] items-center gap-4 rounded-floating border border-line bg-paper px-4.5 pt-6 pb-4 md:mt-10 md:min-h-[11.875rem] md:px-6 md:py-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-7">
        <div className="grid min-w-0 gap-5 md:gap-8">
          <div className="flex min-w-0 items-start gap-3.5 md:gap-6">
            <Avatar
              src={profile.avatarUrl}
              fallback={profile.displayName || profile.identity}
              width={64}
              height={64}
              loading="eager"
              className="size-11 border-0 bg-primary-soft text-sm md:size-16"
            />
            <div className="min-w-0 [overflow-wrap:anywhere]">
              <p className="font-display text-lg font-semibold md:text-[1.625rem]/9">
                {profile.displayName}
              </p>
              <p className="mt-1.5 font-mono text-xs font-medium leading-5 text-primary-deep md:text-[0.9375rem]">
                {profile.identity}
              </p>
            </div>
          </div>

          <p className="sr-only">{profile.description} {copy.summaryScope}</p>
          <div className="flex min-w-0 flex-wrap items-baseline gap-x-3 gap-y-1 text-base text-muted-foreground [overflow-wrap:anywhere]">
            {specimenMode ? count : (
              <a href="#opportunity-results" title={copy.seeOpenRoles} className="rounded-sm underline-offset-4 hover:text-primary-deep hover:underline">
                {count}
              </a>
            )}
            {locationSummary ? (
              <span>
                <span aria-hidden="true" className="mr-3">·</span>
                <span className="sr-only">{copy.locationLabel} </span>
                {locationSummary}
              </span>
            ) : null}
            {latestActivitySummary && profile.latestActivity ? (
              <span className="max-md:sr-only">
                <span aria-hidden="true" className="mr-3">·</span>
                {copy.latestActivityLabel}{" "}
                <time dateTime={profile.latestActivity}>{latestActivitySummary}</time>
              </span>
            ) : null}
          </div>
        </div>

        <div className="flex min-w-0 flex-wrap items-stretch gap-2 md:gap-3">
          <Button
            asChild={!specimenMode}
            disabled={specimenMode || undefined}
            className="h-auto flex-auto whitespace-normal px-3 py-2 text-center text-sm leading-snug md:min-w-[12.375rem] md:flex-none md:text-[0.9375rem]"
          >
            {specimenMode ? (
              sourceLabel
            ) : (
              <a href={profile.githubSourceUrl} target="_blank" rel="noreferrer">
                <ExternalLink aria-hidden="true" />
                {sourceLabel}
              </a>
            )}
          </Button>
          <Button
            type="button"
            variant="outline"
            className="h-auto flex-auto whitespace-normal px-3 py-2 text-center text-sm leading-snug md:min-w-[9.125rem] md:flex-none md:text-[0.9375rem]"
            disabled={specimenMode}
            onClick={handleShare}
          >
            <Share2 aria-hidden="true" />
            {copy.shareProfile}
          </Button>
        </div>
      </div>
    </section>
  );
}
