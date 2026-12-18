import Link from "next/link";
import { Columns2, X } from "lucide-react";
import { useI18n } from "@/components/providers/i18n-provider/use-i18n";
import { Button } from "@/components/ui/button";
import type { LocaleCode } from "@/lib/constants/locales";
import { buildComparisonHref } from "@/lib/opportunities/comparison";
import { trackProductEvent } from "@/lib/telemetry";
import { formatTemplate } from "@/lib/utils/format-template";
import type { ComparisonPanelProps } from "./types";

const COMPARE_FIRST_TWO = {
  en: "Compare the first two jobs",
  pt: "Comparar as duas primeiras vagas",
  es: "Comparar las dos primeras vacantes",
  it: "Confronta le prime due offerte",
  fr: "Comparer les deux premières offres",
  de: "Die ersten beiden Stellen vergleichen",
} satisfies Record<LocaleCode, string>;

export function ComparisonPanel({
  items,
  gridItems,
  onRemove,
  onClear,
}: ComparisonPanelProps): React.ReactNode {
  const { locale, messages } = useI18n();
  const copy = messages.opportunities.comparison;
  const selection = gridItems ? gridItems.slice(0, 2) : items;
  if (!selection.length || (gridItems && selection.length < 2)) return null;
  const href = buildComparisonHref(selection.map((item) => item.id));
  const trackComparisonOpened = () => {
    const possibleFacts = selection.length * 3;
    const facts = selection.reduce((count, item) => count + [
      item.jobLocation?.displayText,
      item.taxonomy?.technologies.length,
      item.taxonomy?.seniority.length,
    ].filter(Boolean).length, 0);
    const ratio = facts / possibleFacts;
    trackProductEvent("Comparison Opened", {
      jobCount: selection.length === 3 ? 3 : 2,
      completeness: ratio >= 0.8 ? "high" : ratio >= 0.5 ? "medium" : "low",
    });
  };

  if (gridItems) {
    return (
      <Button asChild size="lg" className="h-[3.25rem] min-w-[22.5rem] px-8 text-[length:0.9375rem] [&_svg]:size-5">
        <Link href={href} onClick={trackComparisonOpened}>
          <Columns2 aria-hidden="true" />{COMPARE_FIRST_TWO[locale]}
        </Link>
      </Button>
    );
  }

  return (
    <aside
      data-comparison-panel
      className="fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 mx-auto max-h-[45dvh] max-w-[79rem] overflow-auto rounded-floating border border-line bg-paper p-3 shadow-floating-lg sm:inset-x-6 sm:p-4"
      aria-label={copy.title}
    >
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
        <div className="flex flex-wrap items-center gap-x-3">
          <Columns2 className="size-5 text-primary-deep" aria-hidden="true" />
          <h2 className="text-base font-semibold">{copy.title}</h2>
          <span role="status" className="text-sm text-muted-foreground">
            {formatTemplate(copy.selected, { count: items.length.toLocaleString(locale) })}
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-1">
          {items.length >= 2 ? (
            <Button asChild className="px-4">
              <Link onClick={trackComparisonOpened} href={href}>{copy.title}</Link>
            </Button>
          ) : null}
          <Button type="button" variant="ghost" className="px-3" onClick={onClear}>{copy.clear}</Button>
        </div>
      </div>
      {items.length < 2 ? (
        <p className="mt-1 text-sm text-muted-foreground">{copy.selectMore}</p>
      ) : (
        <ul className="mt-2 flex flex-wrap items-center gap-2">
          {items.map((item) => (
            <li key={item.id} className="flex min-w-0 flex-1 basis-48 items-center rounded-control bg-surface-muted pl-3">
              <span className="mr-auto line-clamp-2 text-sm font-semibold [overflow-wrap:anywhere]">
                {item.title}
              </span>
              <Button
                type="button"
                size="icon"
                variant="ghost"
                aria-label={`${messages.opportunities.card.removeFromComparison} · ${item.title}`}
                onClick={() => onRemove(item.id)}
              >
                <X aria-hidden="true" />
              </Button>
            </li>
          ))}
        </ul>
      )}
    </aside>
  );
}
