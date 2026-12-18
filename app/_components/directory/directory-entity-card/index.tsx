import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import type { DirectoryEntityCardProps } from "./types";

export function DirectoryEntityCard({
  href,
  avatarUrl,
  avatarFallback,
  title,
  subtitle,
  details,
  opportunitiesCount,
  opportunitiesLabel,
  actionLabel,
}: DirectoryEntityCardProps): React.ReactNode {
  return (
    <Link
      href={href}
      className="grid h-full min-h-[6.4375rem] grid-cols-[auto_minmax(0,1fr)_auto] content-start gap-x-3 gap-y-3 rounded-floating border border-line bg-paper p-4.5 transition-colors hover:border-primary-deep hover:bg-primary-soft/35 md:min-h-[13.375rem] md:gap-x-4 md:gap-y-0 md:px-5 md:py-5.5"
    >
      <Avatar
        src={avatarUrl}
        fallback={avatarFallback}
        width={52}
        height={52}
        className="size-9 border-0 bg-primary-soft text-sm max-md:row-span-2 md:size-13"
      />
      <div className="min-w-0 [overflow-wrap:anywhere]">
        <h2 className="font-display text-base font-semibold text-foreground md:text-[1.1875rem]/7">
          {title}
        </h2>
        <p className="mt-1 text-sm font-medium text-muted-foreground max-md:sr-only">
          {subtitle}
        </p>
      </div>
      <ArrowUpRight className="size-5 text-primary-deep" aria-hidden="true" />
      <span className="sr-only">{actionLabel}</span>

      <div className="col-span-2 col-start-2 flex flex-wrap items-baseline gap-x-2 gap-y-1 text-sm text-muted-foreground max-[360px]:gap-x-1.5 max-[360px]:text-[0.8125rem] md:col-span-full md:mt-9 md:justify-between md:border-t md:border-line md:pt-5">
        <span className="md:text-base">
          {opportunitiesCount ? (
            <span className="md:mr-1 md:text-4xl md:font-semibold md:tracking-[-0.036em] md:text-foreground">
              {opportunitiesCount}{" "}
            </span>
          ) : null}
          {opportunitiesLabel}
        </span>
        {details.map((detail) => (
          detail.dateTime ? (
            <span key={detail.dateTime} className="font-medium">
              <span aria-hidden="true" className="md:hidden">· </span>
              <span className="md:sr-only">{detail.label} </span>
              <time dateTime={detail.dateTime}>{detail.value}</time>
            </span>
          ) : (
            <span key={detail.id} className="sr-only">
              {detail.label} {detail.value}
            </span>
          )
        ))}
      </div>
    </Link>
  );
}
