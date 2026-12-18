import * as React from "react";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getCommunityStatus } from "@/lib/opportunities/status";
import { buildOpportunityTrustSummary } from "@/lib/opportunities/trust";
import { DETAIL_COPY } from "../copy";
import type { DataConfidenceProps } from "./types";

export function DataConfidence({
  item,
  summary,
  facts,
  locale,
  copy,
  isDialog,
  updatedAt,
  onBack,
  refreshVerification,
}: DataConfidenceProps): React.ReactNode {
  const headingRef = React.useRef<HTMLHeadingElement>(null);
  const Heading = isDialog ? "h3" : "h2";
  const [verifiedAt, setVerifiedAt] = React.useState<string | null>(null);
  const lastVerifiedAt = summary.lastVerifiedAt ?? verifiedAt;
  const text = DETAIL_COPY[locale];
  const formatter = new Intl.DateTimeFormat(locale, {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "UTC",
  });
  const sources = item.sources?.length
    ? item.sources
    : [{ id: item.id, repository: item.repository, url: item.url }];
  const values = {
    location: facts.location,
    seniority: facts.seniority.join(", "),
    workModel: facts.workModels.join(", "),
  };

  React.useEffect(() => {
    headingRef.current?.focus();
  }, []);

  React.useEffect(() => {
    if (!refreshVerification || summary.lastVerifiedAt) return;
    let active = true;
    getCommunityStatus().then((status) => {
      if (active) setVerifiedAt(buildOpportunityTrustSummary(item, status).lastVerifiedAt);
    }).catch(() => {
      // The listing remains usable when the optional status artifact is unavailable.
      if (active) setVerifiedAt(null);
    });
    return () => { active = false; };
  }, [item, refreshVerification, summary.lastVerifiedAt]);

  return (
    <section aria-labelledby="data-confidence-title">
      <Heading id="data-confidence-title" ref={headingRef} tabIndex={-1} className="scroll-mt-6 text-lg font-semibold focus:outline-none">
        {text.sourceTitle}
      </Heading>
      <dl className="mt-4 space-y-3 text-product-body">
        {summary.fields.map(({ field, provenance }) => (
          <div key={field} className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
            <dt className="text-muted-foreground">{copy.fields[field]}</dt>
            <dd className="ml-auto text-right font-semibold">
              {values[field] || copy.states.unknown}
              {values[field] ? (
                <span className="ml-2 inline-block text-label font-medium text-muted-foreground">
                  {copy.states[provenance]}
                </span>
              ) : null}
            </dd>
          </div>
        ))}
      </dl>
      <Button type="button" variant="outline" className="mt-6 w-full" onClick={onBack}>
        <ArrowLeft aria-hidden="true" />{text.backToDetails}
      </Button>

      <dl className="mt-6 space-y-2 border-t border-line pt-5 text-sm">
        <div className="flex flex-wrap justify-between gap-x-4">
          <dt className="text-muted-foreground">{copy.lastVerified}</dt>
          <dd>
            {lastVerifiedAt
              ? <time dateTime={lastVerifiedAt}>{formatter.format(new Date(lastVerifiedAt))} UTC</time>
              : copy.verificationUnavailable}
          </dd>
        </div>
        <div className="flex flex-wrap justify-between gap-x-4">
          <dt className="text-muted-foreground">{copy.published}</dt>
          <dd><time dateTime={item.createdAt}>{formatter.format(new Date(item.createdAt))} UTC</time></dd>
        </div>
        <div className="flex flex-wrap justify-between gap-x-4">
          <dt className="text-muted-foreground">{copy.sources}</dt>
          <dd>{summary.sourceCount.toLocaleString(locale)}</dd>
        </div>
      </dl>
      {item.updatedAt !== item.createdAt ? (
        <p className="mt-2 text-sm text-muted-foreground">
          <time dateTime={item.updatedAt}>{updatedAt}</time>
        </p>
      ) : null}
      <ul className="mt-3 text-sm">
        {sources.map((source) => (
          <li key={source.id}>
            <a href={source.url} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 font-mono text-primary-deep underline-offset-4 hover:underline">
              {source.repository}<ExternalLink className="size-4 shrink-0" aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
      {item.contentLicenses?.length ? (
        <details className="mt-1 text-xs leading-5 text-muted-foreground">
          <summary className="cursor-pointer py-3 text-sm font-medium text-primary-deep">{copy.licenses}</summary>
          {item.contentLicenses.map((license) => (
            <div key={license.repository} className="mt-3">
              <a href={license.licenseUrl} target="_blank" rel="noreferrer" className="text-primary-deep underline-offset-4 hover:underline">
                {license.repository} · {license.spdx}
              </a>
              <p className="mt-2 whitespace-pre-line">{license.notice}</p>
            </div>
          ))}
        </details>
      ) : null}
      <p className="mt-4 text-sm leading-5 text-muted-foreground">{copy.originalAuthority}</p>
    </section>
  );
}
