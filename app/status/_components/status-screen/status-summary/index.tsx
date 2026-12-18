import Link from "next/link";
import { CircleAlert, CircleCheck, CircleMinus, UsersRound } from "lucide-react";
import { useI18n } from "@/components/providers/i18n-provider/use-i18n";
import { Button } from "@/components/ui/button";
import { PUBLIC_ROUTES } from "@/lib/navigation/routes";
import { buildCommunityPath } from "@/lib/opportunities/routing";
import type { StatusSummaryProps } from "./types";

const RECENT_PUBLICATION_COUNT = 4;

export function StatusSummary({ status }: StatusSummaryProps): React.ReactNode {
  const { locale, messages } = useI18n();
  const copy = messages.statusPage;
  const recent = status.items
    .flatMap((item) => item.lastPostedAt ? [{ ...item, lastPostedAt: item.lastPostedAt }] : [])
    .sort((a, b) => Date.parse(b.lastPostedAt) - Date.parse(a.lastPostedAt))
    .slice(0, RECENT_PUBLICATION_COUNT);
  const date = new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  });
  const totals = [
    { label: copy.healthy, value: status.totals.healthy, color: "bg-primary-soft" },
    { label: copy.noOpenings, value: status.totals.noOpenings, color: "bg-lavender" },
    { label: copy.errors, value: status.totals.errors, color: "bg-paper" },
  ];

  return (
    <>
      <dl className="grid grid-cols-3 gap-2 md:gap-5">
        {totals.map(({ label, value, color }) => (
          <div key={label} className={`flex min-h-[6.3125rem] flex-col gap-2 rounded-floating border border-line p-3 [overflow-wrap:anywhere] md:min-h-[8.9375rem] md:gap-3 md:p-6 ${color}`}>
            <dt className="text-sm font-semibold md:text-lg">{label}</dt>
            <dd className="mt-auto text-[2.0625rem]/[1.2] font-semibold tracking-[-0.036em] tabular-nums md:text-[2.75rem]/[1.2]">
              {value.toLocaleString(locale)}
            </dd>
          </div>
        ))}
      </dl>

      {recent.length ? (
        <section className="mt-11 md:mt-13" aria-labelledby="latest-publication">
          <h2 id="latest-publication" className="font-display text-[1.4375rem]/9 font-semibold tracking-[-0.036em] md:text-[1.8125rem]/9">
            {copy.lastPost}
          </h2>
          <ul className="mt-6 border-t border-line">
            {recent.map((item) => {
              const Icon = item.state === "healthy" ? CircleCheck : item.state === "error" ? CircleAlert : CircleMinus;
              return (
                <li key={item.repository} className="border-b border-line last:border-0">
                  <Link
                    href={buildCommunityPath(item.repository)}
                    className="flex min-h-15 items-center gap-4 rounded-control py-2 pr-3 transition-colors hover:bg-paper hover:text-primary-deep"
                  >
                    <Icon aria-hidden="true" className={item.state === "error" ? "size-5 shrink-0 text-destructive" : "size-5 shrink-0 text-primary-deep"} />
                    <span className="min-w-0 flex-1 text-base font-semibold [overflow-wrap:anywhere]">
                      {item.name}
                      <span className="sr-only"> {copy.states[item.state]}</span>
                    </span>
                    <time dateTime={item.lastPostedAt} className="shrink-0 text-[0.9375rem] font-medium text-muted-foreground">
                      {date.format(new Date(item.lastPostedAt))}
                    </time>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      ) : null}
      <Button asChild size="lg" className="mt-8 w-full text-[0.9375rem] sm:w-auto sm:min-w-[14.375rem]">
        <Link href={PUBLIC_ROUTES.communities}>
          <UsersRound aria-hidden="true" />
          {copy.viewCommunities}
        </Link>
      </Button>
    </>
  );
}
