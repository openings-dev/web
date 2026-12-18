"use client";

import * as React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink, X } from "lucide-react";
import { useI18n } from "@/components/providers/i18n-provider/use-i18n";
import { Button } from "@/components/ui/button";
import { getJobFacts } from "@/app/opportunities/_components/opportunity-details/facts";
import { localizedEntryPath } from "@/lib/navigation/localized-routes";
import { fetchOpportunityById } from "@/lib/opportunities/api";
import { buildComparisonHref, parseComparisonIds } from "@/lib/opportunities/comparison";
import { buildCommunityPath } from "@/lib/opportunities/routing";
import type { OpportunityItem } from "@/lib/opportunities/types";
import { cn } from "@/lib/utils/tailwind";
import { formatTemplate } from "@/lib/utils/format-template";
import { COMPARISON_COPY } from "./copy";

export function ComparisonScreen(): React.ReactNode {
  const searchParams = useSearchParams();
  const { locale, messages } = useI18n();
  const { card, comparison: copy, feedback } = messages.opportunities;
  const text = COMPARISON_COPY[locale];
  const gridHref = `${localizedEntryPath("/opportunities", locale)}?view=grid`;
  const ids = React.useMemo(() => parseComparisonIds(searchParams.get("jobs")), [searchParams]);
  const requestKey = ids.join(",");
  const [result, setResult] = React.useState<{
    key: string;
    items: OpportunityItem[];
    failed: boolean;
  } | null>(null);

  React.useEffect(() => {
    let active = true;
    Promise.allSettled(ids.map((id) => fetchOpportunityById(id))).then((results) => {
      if (!active) return;
      const available = results.flatMap((result) =>
        result.status === "fulfilled" && result.value ? [result.value] : []);
      setResult({
        key: requestKey,
        items: [...new Map(available.map((job) => [job.id, job])).values()],
        failed: results.some((result) => result.status === "rejected"),
      });
    });
    return () => { active = false; };
  }, [ids, requestKey]);

  const items = result?.key === requestKey ? result.items : [];
  const loading = ids.length > 0 && result?.key !== requestKey;
  const missing = !loading && items.length < ids.length;
  const date = new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeZone: "UTC" });
  const columns = items.map((item) => {
    const facts = getJobFacts(item, locale);
    return {
      item,
      fields: [
        facts.workModels.join(" · "),
        facts.seniority.join(" · "),
        facts.technologies.join(" · "),
        facts.location,
      ],
    };
  });
  const labels = [card.dataConfidence.fields.workModel, copy.level, text.stack, copy.location];

  return (
    <section className="mx-auto w-full max-w-[83rem] px-5 py-6 sm:px-6 lg:px-8 lg:py-8">
      <Link href={gridHref} className="inline-flex min-h-11 items-center gap-2 text-product-body font-semibold text-primary-deep hover:underline">
        <ArrowLeft className="size-5" aria-hidden="true" />{text.grid}
      </Link>
      <header className="mt-6">
        <h1 className="font-display text-[clamp(1.9375rem,4vw,2.875rem)] leading-[1.15] font-semibold tracking-[-0.036em]">{copy.title}</h1>
        {items.length >= 2 ? (
          <p className="mt-3 text-product-body text-muted-foreground lg:text-lg">
            {formatTemplate(text.missing, { unknown: copy.unknown })}
          </p>
        ) : null}
      </header>

      {loading ? <p className="mt-8" role="status">{feedback.selectedLoading}</p> : null}
      {missing ? (
        <p className="mt-8 text-muted-foreground" role="alert">
          {result?.failed ? feedback.partialLoadError : feedback.selectedNotFound}
        </p>
      ) : null}
      {!loading && items.length < 2 ? (
        <div className="mt-8 rounded-panel border border-line bg-paper p-6">
          <p className="text-base text-muted-foreground">{copy.selectMore}</p>
          <Button asChild className="mt-4"><Link href={gridHref}>{text.grid}</Link></Button>
        </div>
      ) : null}

      {items.length >= 2 ? (
        <div
          className="mt-8 overflow-x-auto rounded-panel border border-line bg-paper px-3 sm:px-6 lg:px-8"
          tabIndex={0}
          role="region"
          aria-label={copy.title}
        >
          <table className={cn(
            "w-full table-fixed border-collapse text-left text-product-body [overflow-wrap:anywhere] lg:text-[1.0625rem]",
            items.length === 3 ? "min-w-[52rem]" : "min-w-[36rem]",
          )}>
            <caption className="sr-only">{copy.title}</caption>
            <thead>
              <tr>
                <th scope="col" className="sticky left-0 w-[24%] bg-paper py-6 text-muted-foreground">
                  <span className="sr-only">{copy.title}</span>
                </th>
                {items.map((item) => (
                  <th key={item.id} scope="col" className="px-2 py-7 align-top lg:px-4 lg:py-9">
                    <div className="flex items-start gap-2">
                      <span className="font-display text-xl leading-tight font-semibold tracking-tight lg:text-[1.625rem]">
                        {item.title}
                      </span>
                      {items.length > 2 ? (
                        <Button asChild size="icon" variant="ghost" className="-mt-1 ml-auto shrink-0">
                          <Link
                            href={buildComparisonHref(items.filter((other) => other.id !== item.id).map((other) => other.id))}
                            aria-label={`${card.removeFromComparison} · ${item.title}`}
                            replace
                          >
                            <X aria-hidden="true" />
                          </Link>
                        </Button>
                      ) : null}
                    </div>
                    <Link
                      className="mt-1 inline-flex min-h-11 items-center text-base font-normal text-muted-foreground hover:text-primary-deep hover:underline"
                      href={buildCommunityPath(item.repository)}
                    >
                      {item.community.name || item.repository}
                    </Link>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {labels.map((label, index) => (
                <tr key={label} className="border-t border-line">
                  <th scope="row" className="sticky left-0 bg-paper py-4 pr-3 font-medium text-muted-foreground lg:py-5">
                    {label}
                  </th>
                  {columns.map(({ item, fields }) => (
                    <td key={item.id} className="px-2 py-4 font-semibold lg:px-4 lg:py-5">
                      {fields[index] || copy.unknown}
                    </td>
                  ))}
                </tr>
              ))}
              <tr className="border-t border-line">
                <th scope="row" className="sticky left-0 bg-paper py-4 pr-3 font-medium text-muted-foreground lg:py-5">
                  {copy.date}
                </th>
                {items.map((item) => (
                  <td key={item.id} className="px-2 py-4 font-semibold lg:px-4 lg:py-5">
                    <time dateTime={item.createdAt}>{date.format(new Date(item.createdAt))}</time>
                    {item.freshness ? (
                      <span className="ml-2 inline-block text-label font-normal text-muted-foreground">
                        {card.similar.freshness[item.freshness.status]}
                      </span>
                    ) : null}
                  </td>
                ))}
              </tr>
              <tr className="border-t border-line">
                <th scope="row" className="sticky left-0 bg-paper py-3 pr-3 font-medium text-muted-foreground">
                  {card.allSources}
                </th>
                {items.map((item) => (
                  <td key={item.id} className="px-2 py-3 lg:px-4">
                    {(item.sources?.length ? item.sources : [item]).map((source) => (
                      <a key={source.id} href={source.url} target="_blank" rel="noreferrer"
                        className="flex min-h-11 items-center gap-1.5 font-mono text-sm text-primary-deep hover:underline">
                        {source.repository}<ExternalLink className="size-4 shrink-0" aria-hidden="true" />
                      </a>
                    ))}
                  </td>
                ))}
              </tr>
            </tbody>
            <tfoot>
              <tr>
                <td />
                {items.map((item) => (
                  <td key={item.id} className="px-2 pt-5 pb-9 lg:px-4 lg:pb-12">
                    <Button asChild size="lg" className="h-auto min-h-12 w-full max-w-56 px-3 py-3 text-[length:0.9375rem] leading-snug whitespace-normal">
                      <Link href={`${gridHref}&job=${encodeURIComponent(item.id)}`}
                        aria-label={formatTemplate(card.openDetailsAriaLabel, { title: item.title })}>
                        <ArrowRight aria-hidden="true" />{text.details}
                      </Link>
                    </Button>
                  </td>
                ))}
              </tr>
            </tfoot>
          </table>
        </div>
      ) : null}
    </section>
  );
}
