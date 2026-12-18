"use client";

import * as React from "react";
import { Activity, AtSign, Bell, Bookmark, BookOpen, BriefcaseBusiness, Users } from "lucide-react";
import Link from "next/link";
import { GithubIcon } from "@/components/icons/github";
import { usePathname, useRouter } from "next/navigation";
import { useI18n } from "@/components/providers/i18n-provider/use-i18n";
import { Button } from "@/components/ui/button";
import { AVAILABLE_LOCALES } from "@/lib/constants/locales";
import { EXTERNAL_ROUTES, PUBLIC_ROUTES } from "@/lib/navigation/routes";
import {
  localizedEntryPath,
  localizedEquivalentPath,
  localizedLocaleFromPath,
} from "@/lib/navigation/localized-routes";
import { cn } from "@/lib/utils/tailwind";
import { BrandLogo } from "./brand-logo";
import { HeaderNav } from "./header-nav";
import { LanguageSwitcher } from "./language-switcher";
import { headerStyles } from "./styles";
import { ThemeToggle } from "./theme-toggle";
import { MobileNavigation } from "./mobile-navigation";
import type { MobileNavigationGroup } from "./mobile-navigation/types";
import type { HeaderProps, LocaleCode } from "./types";

export function Header({
  className,
  logoHref = "/",
  locale,
  locales,
  position = "sticky",
  onLocaleChange,
}: HeaderProps): React.ReactNode {
  const pathname = usePathname();
  const router = useRouter();
  const { locale: currentLocale, messages, setLocale } = useI18n();
  const routeLocale = localizedLocaleFromPath(pathname);
  const activeLocale = locale ?? routeLocale ?? currentLocale;
  const localizedHomePath = localizedEntryPath("/", activeLocale);
  const availableLocales = locales?.length ? locales : AVAILABLE_LOCALES;
  const jobs = localizedEntryPath("/opportunities", activeLocale);
  const personalItems = [
    { label: messages.opportunities.discovery.saved, href: jobs + "?saved=true", Icon: Bookmark },
    { label: messages.opportunities.newForYou.title, href: jobs + "?new=true&follow=true", Icon: Bell },
  ];
  const primaryNavItems = [
    { label: messages.header.nav.discover, href: jobs, Icon: BriefcaseBusiness },
    { label: messages.header.nav.communities, href: PUBLIC_ROUTES.communities, Icon: Users },
    { label: messages.header.nav.authors, href: PUBLIC_ROUTES.authors, Icon: AtSign },
    { label: messages.header.nav.docs, href: PUBLIC_ROUTES.docs, Icon: BookOpen },
    { label: messages.header.nav.status, href: PUBLIC_ROUTES.status, Icon: Activity },
  ];
  const mobileNavigation = messages.header.mobileNavigation;
  const mobileGroups: MobileNavigationGroup[] = [
    {
      id: "primary",
      label: mobileNavigation.groups.primary,
      items: [primaryNavItems[0], ...personalItems, ...primaryNavItems.slice(1)],
    },
    {
      id: "resources",
      label: mobileNavigation.groups.resources,
      items: [
        { label: messages.footer.links.reports, href: PUBLIC_ROUTES.reports },
        { label: messages.footer.links.overview, href: PUBLIC_ROUTES.overview },
        {
          label: messages.footer.links.apiReference,
          href: PUBLIC_ROUTES.apiReference,
        },
        {
          label: messages.footer.links.maintainers,
          href: PUBLIC_ROUTES.communityGuide,
        },
        {
          label: messages.footer.links.contributing,
          href: PUBLIC_ROUTES.contributing,
        },
        {
          label: messages.footer.links.designSystem,
          href: PUBLIC_ROUTES.design,
        },
      ],
    },
    {
      id: "help",
      label: mobileNavigation.groups.help,
      items: [
        {
          label: messages.footer.links.reportIssue,
          href: EXTERNAL_ROUTES.reportIssue,
          external: true,
        },
        {
          label: messages.footer.links.privacyPolicy,
          href: PUBLIC_ROUTES.privacy,
        },
        {
          label: messages.footer.links.termsOfService,
          href: PUBLIC_ROUTES.terms,
        },
      ],
    },
  ];

  const handleLocaleChange = React.useCallback(
    (nextLocale: LocaleCode) => {
      if (onLocaleChange) {
        onLocaleChange(nextLocale);
        return;
      }

      if (locale === undefined) {
        setLocale(nextLocale);
        const destination = localizedEquivalentPath(pathname, nextLocale);
        if (destination) {
          router.push(`${destination}${window.location.search}`);
        }
      }
    },
    [locale, onLocaleChange, pathname, router, setLocale],
  );

  return (
    <header className={cn(headerStyles({ position }), className)}>
      <div className="mx-auto grid h-18 w-full max-w-[83rem] grid-cols-[minmax(0,1fr)_auto] items-center gap-1 px-3 min-[375px]:px-5 sm:px-6 lg:px-8 xl:h-[82px] xl:grid-cols-[auto_1fr_auto] xl:gap-3">
        <BrandLogo
          className="w-fit max-w-full p-0 [&>svg]:max-w-full [&>svg]:h-[25px] sm:[&>svg]:h-8"
          href={logoHref === "/" ? localizedHomePath : logoHref}
          brandName={messages.header.brandName}
        />
        <HeaderNav items={primaryNavItems} ariaLabel={messages.header.primaryNavigationAriaLabel} />
        <div className="flex min-w-0 items-center justify-end gap-1 sm:gap-2">
          {personalItems.map(({ href, label, Icon }) => (
            <Button
              key={href}
              asChild
              size="icon"
              variant="ghost"
              className="hidden text-primary-deep xl:flex"
            >
              <Link href={href} title={label} aria-label={label}>
                <Icon aria-hidden="true" className="size-5" />
              </Link>
            </Button>
          ))}
          <ThemeToggle className="hidden xl:flex" />
          <LanguageSwitcher
            className="hidden xl:block"
            locale={activeLocale}
            locales={availableLocales}
            placeholder={messages.header.languagePlaceholder}
            ariaLabel={messages.header.languageAriaLabel}
            changedTemplate={messages.header.languageChanged}
            onLocaleChange={handleLocaleChange}
          />
          <Button
            asChild
            variant="default"
            size="sm"
            className="h-11 gap-1.5 rounded-full border-transparent bg-night px-2.5 text-xs font-semibold text-night-foreground hover:bg-night/90 min-[375px]:px-4 min-[375px]:text-sm dark:bg-primary dark:text-primary-foreground dark:hover:bg-primary/90"
          >
            <a
              href={EXTERNAL_ROUTES.githubRepository}
              target="_blank"
              rel="noreferrer"
              title={mobileNavigation.githubStar.ariaLabel}
            >
              <GithubIcon className="size-4" aria-hidden="true" />
              <span>{mobileNavigation.githubStar.action}</span>
            </a>
          </Button>
          <MobileNavigation
            groups={mobileGroups}
            githubStar={{
              ...mobileNavigation.githubStar,
              href: EXTERNAL_ROUTES.githubRepository,
            }}
            ariaLabel={messages.header.primaryNavigationAriaLabel}
            openMenuAriaLabel={messages.header.openNavigationMenuAriaLabel}
            closeMenuAriaLabel={messages.header.closeNavigationMenuAriaLabel}
          >
            {(portalContainer) => (
              <>
                <ThemeToggle />
                <LanguageSwitcher
                  className="min-w-0 flex-1"
                  portalContainer={portalContainer}
                  locale={activeLocale}
                  locales={availableLocales}
                  placeholder={messages.header.languagePlaceholder}
                  ariaLabel={messages.header.languageAriaLabel}
                  changedTemplate={messages.header.languageChanged}
                  feedbackMode="inline"
                  onLocaleChange={handleLocaleChange}
                />
              </>
            )}
          </MobileNavigation>
        </div>
      </div>
    </header>
  );
}
