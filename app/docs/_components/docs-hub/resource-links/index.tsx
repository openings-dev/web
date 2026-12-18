import Link from "next/link";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import { useI18n } from "@/components/providers/i18n-provider/use-i18n";
import type { ResourceLinksProps } from "./types";

export function ResourceLinks({ resources }: ResourceLinksProps): React.ReactNode {
  const { messages } = useI18n();
  return (
    <ul className="grid min-w-0 gap-2.5 md:gap-4">
      {resources.map(({ key, href, icon: Icon, external }) => {
        const copy = messages.docsHub.resources[key];
        const DirectionIcon = external ? ArrowUpRight : ChevronRight;
        const content = (
          <>
            <Icon className="size-5 shrink-0 text-primary-deep" aria-hidden="true" />
            <span className="min-w-0 flex-1 [overflow-wrap:anywhere]">
              <span className="block text-base leading-snug font-semibold text-foreground">
                {copy.title}
              </span>
              <span className="mt-1 block text-[0.8125rem]/[1.45] text-muted-foreground">
                {copy.description}
              </span>
            </span>
            <DirectionIcon className="size-5 shrink-0 text-muted-foreground" aria-hidden="true" />
          </>
        );
        const className = "flex min-h-[5.6875rem] min-w-0 items-center gap-3.5 rounded-floating border border-line bg-paper px-5 py-4 transition-colors hover:border-primary-deep hover:bg-primary-soft/35 md:min-h-[6.4375rem]";
        return (
          <li key={key}>
            {external || href.startsWith("#") ? (
              <a href={href} className={className} target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined}>
                {content}
              </a>
            ) : (
              <Link href={href} className={className}>{content}</Link>
            )}
          </li>
        );
      })}
    </ul>
  );
}
