"use client";

import Link from "next/link";
import {
  Activity,
  ArrowLeft,
  BookOpenText,
  Braces,
  ExternalLink,
  FileText,
  GitBranch,
  GitPullRequest,
  LifeBuoy,
  Palette,
  ScrollText,
  ShieldCheck,
  UsersRound,
} from "lucide-react";
import { GithubIcon } from "@/components/icons/github";
import { Button } from "@/components/ui/button";
import { localizedEntryPath } from "@/lib/navigation/localized-routes";
import { ResourceLinks } from "./resource-links";
import { useI18n } from "@/components/providers/i18n-provider/use-i18n";
import { EXTERNAL_ROUTES, PUBLIC_ROUTES } from "@/lib/navigation/routes";
import {
  DocsHubGroupId,
  type DocsHubGroupDefinition,
  type DocsHubResourceDefinition,
} from "./types";

const DOCS_GROUPS = Object.freeze<readonly DocsHubGroupDefinition[]>([
  {
    id: DocsHubGroupId.StartHere,
    titleKey: "startHere",
    resources: [
      {
        key: "overview",
        href: PUBLIC_ROUTES.overview,
        icon: BookOpenText,
      },
    ],
  },
  {
    id: DocsHubGroupId.Integration,
    titleKey: "integration",
    resources: [
      {
        key: "apiReference",
        href: PUBLIC_ROUTES.apiReference,
        icon: Braces,
      },
      {
        key: "communityGuide",
        href: PUBLIC_ROUTES.communityGuide,
        icon: UsersRound,
      },
      {
        key: "contributing",
        href: PUBLIC_ROUTES.contributing,
        icon: GitPullRequest,
      },
    ],
  },
  {
    id: DocsHubGroupId.Product,
    titleKey: "product",
    resources: [
      {
        key: "designSystem",
        href: PUBLIC_ROUTES.design,
        icon: Palette,
      },
      {
        key: "support",
        href: EXTERNAL_ROUTES.support,
        icon: LifeBuoy,
        external: true,
      },
      {
        key: "privacy",
        href: PUBLIC_ROUTES.privacy,
        icon: ShieldCheck,
      },
      {
        key: "terms",
        href: PUBLIC_ROUTES.terms,
        icon: ScrollText,
      },
    ],
  },
]);

const PRIMARY_RESOURCES: readonly DocsHubResourceDefinition[] = [
  { key: "guide", href: "#guide", icon: GitBranch },
  { key: "status", href: PUBLIC_ROUTES.status, icon: Activity },
  { key: "github", href: EXTERNAL_ROUTES.githubRepository, icon: GithubIcon, external: true },
  { key: "communities", href: PUBLIC_ROUTES.communities, icon: UsersRound },
];

export function DocsHub(): React.ReactNode {
  const { messages, locale } = useI18n();
  const copy = messages.docsHub;
  const github = messages.header.mobileNavigation.githubStar;
  const guide: readonly DocsHubResourceDefinition[] = [
    { key: "publication", href: PUBLIC_ROUTES.communities, icon: FileText },
    { key: "organization", href: PUBLIC_ROUTES.methodology, icon: Braces },
    { key: "verification", href: localizedEntryPath("/opportunities", locale), icon: ExternalLink },
  ];

  return (
    <article id="guide" className="group mx-auto w-full max-w-[83rem] scroll-mt-24 px-5 pt-6.5 pb-16 target:pt-3.5 sm:px-6 md:pt-11 md:target:pt-8 lg:px-8">
      <header className="mb-7 md:mb-9">
        <a
          href="#"
          className="mb-3 hidden min-h-11 items-center gap-2.5 rounded-control text-[0.9375rem] font-semibold text-primary-deep underline-offset-4 group-target:inline-flex hover:underline md:mb-5"
        >
          <ArrowLeft className="size-4.5" aria-hidden="true" />
          {copy.title}
        </a>
        <h1 className="font-display text-[1.9375rem]/[1.22] font-semibold tracking-[-0.036em] md:text-[2.875rem]/[1.15]">
          <span className="group-target:hidden">{copy.title}</span>
          <span className="hidden group-target:inline">{copy.resources.guide.title}</span>
        </h1>
        <p className="mt-3 text-[0.9375rem]/[1.45] text-muted-foreground md:text-lg/[1.45]">
          <span className="group-target:hidden">{copy.description}</span>
          <span className="hidden group-target:inline">{copy.guideDescription}</span>
        </p>
      </header>

      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.79fr)_minmax(0,1fr)] xl:gap-10">
        <nav aria-label={copy.navigationLabel} className="min-w-0">
          <div className="group-target:hidden"><ResourceLinks resources={PRIMARY_RESOURCES} /></div>
          <div className="hidden group-target:block"><ResourceLinks resources={guide} /></div>
        </nav>
        <aside className="focus-context-inverse hidden min-h-[16.4375rem] rounded-floating bg-night p-7 text-night-foreground lg:block">
          <GithubIcon className="size-9 text-primary" />
          <h2 className="font-display mt-8 text-[2rem]/[1.3] font-semibold tracking-[-0.036em] [overflow-wrap:anywhere]">
            {EXTERNAL_ROUTES.githubRepository.split("/").slice(-2).join("/")}
          </h2>
          <Button asChild className="mt-10 min-w-[13.625rem] text-[0.9375rem]">
            <a href={EXTERNAL_ROUTES.githubRepository} target="_blank" rel="noreferrer" title={github.ariaLabel}>
              <GithubIcon />
              {github.action}
            </a>
          </Button>
        </aside>
      </div>

      <div className="mt-12 grid gap-x-8 gap-y-6 border-t border-line pt-8 md:grid-cols-3">
        {DOCS_GROUPS.map((group) => (
          <section key={group.id} aria-labelledby={`docs-group-${group.id}`} className="min-w-0">
            <h2 id={`docs-group-${group.id}`} className="font-display text-xl font-semibold tracking-[-0.02em]">
              {copy.groups[group.titleKey]}
            </h2>
            <ul className="mt-3 divide-y divide-line">
              {group.resources.map(({ key, href, icon: Icon, external }) => {
                const resource = copy.resources[key];
                const content = (
                  <>
                    <Icon className="mt-0.5 size-4 shrink-0 text-primary-deep" aria-hidden="true" />
                    <span className="min-w-0 [overflow-wrap:anywhere]">
                      <span className="block text-sm font-semibold">{resource.title}</span>
                      <span className="mt-1 block text-[0.8125rem]/5 text-muted-foreground">
                        {resource.description}
                      </span>
                    </span>
                  </>
                );
                const className = "flex min-h-11 gap-3 rounded-sm py-3 transition-colors hover:text-primary-deep";
                return (
                  <li key={key}>
                    {external ? (
                      <a className={className} href={href}>{content}</a>
                    ) : (
                      <Link className={className} href={href}>{content}</Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </article>
  );
}
