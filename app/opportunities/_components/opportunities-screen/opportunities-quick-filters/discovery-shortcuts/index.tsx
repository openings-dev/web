import { Clock3, Ellipsis } from "lucide-react";
import Link from "next/link";
import { useI18n } from "@/components/providers/i18n-provider/use-i18n";
import { Button } from "@/components/ui/button";
import { trackProductEvent } from "@/lib/telemetry";

import type { DiscoveryShortcutsProps } from "./types";

function toggled(values: string[], value: string) {
  return values.includes(value) ? values.filter((entry) => entry !== value) : [...values, value];
}

export function DiscoveryShortcuts({
  filters,
  onFieldChange,
  curatedLinks = false,
}: DiscoveryShortcutsProps): React.ReactNode {
  const { locale, messages } = useI18n();
  const copy = messages.opportunities.discovery;
  const shortcuts = [
    {
      id: "remote",
      slug: "remote",
      label: copy.remote,
      action: () => onFieldChange("workModels", toggled(filters.workModels, "remote")),
    },
    {
      id: "internship",
      slug: "internships",
      label: copy.internship,
      action: () => onFieldChange("seniority", toggled(filters.seniority, "internship")),
    },
    {
      id: "react",
      slug: "react",
      label: "React",
      action: () => onFieldChange("technologies", toggled(filters.technologies, "react")),
    },
    {
      id: "data-ai",
      slug: "data-ai",
      label: copy.dataAi,
      action: () => onFieldChange("areas", toggled(filters.areas, "data-ai")),
    },
    {
      id: "devops",
      slug: "devops",
      label: "DevOps",
      action: () => onFieldChange("areas", toggled(filters.areas, "devops-sre")),
    },
  ];
  const trackShortcut = (shortcut: (typeof shortcuts)[number]) => {
    trackProductEvent("Discovery Shortcut Opened", {
      shortcut: shortcut.id,
      locale,
    });
  };
  const openShortcut = (shortcut: (typeof shortcuts)[number]) => {
    trackShortcut(shortcut);
    shortcut.action();
  };

  return (
    <div className="mt-4 flex min-w-0 flex-wrap items-center gap-1.5 @md:gap-2">
      {[shortcuts[0], shortcuts[2]].map((shortcut) => (
        <Button
          key={shortcut.id}
          variant="outline"
          className="rounded-full px-2 text-[13px] @md:px-4 @md:text-sm @lg:px-5"
          onClick={() => openShortcut(shortcut)}
        >
          {shortcut.label}
        </Button>
      ))}
      <Button
        variant="outline"
        className="rounded-full px-2 text-[13px] @md:px-4 @md:text-sm @lg:px-5"
        onClick={() => onFieldChange("freshnessDays", "7")}
      >
        {copy.lastDays.replace("{days}", "7")}
      </Button>
      <Button
        variant="outline"
        className="hidden rounded-full @min-[43rem]:inline-flex"
        onClick={() => onFieldChange("newOnly", true)}
      >
        <Clock3 className="size-4" aria-hidden="true" />
        {copy.newSinceVisit}
      </Button>
      <details
        className="group relative ml-auto @min-[43rem]:ml-0"
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false;
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            event.currentTarget.open = false;
            event.currentTarget.querySelector("summary")?.focus();
          }
        }}
      >
        <summary
          className="grid size-11 cursor-pointer list-none place-items-center rounded-full hover:bg-surface-muted group-open:bg-primary-soft [&::-webkit-details-marker]:hidden"
          aria-label={copy.shortcutsLabel}
        >
          <Ellipsis className="size-5" />
        </summary>
        <div className="absolute right-0 top-full z-20 mt-2 grid w-60 gap-1 rounded-card border border-line bg-paper p-2 shadow-floating-md">
          {shortcuts.map((shortcut) =>
            curatedLinks ? (
              <Button key={shortcut.id} asChild variant="ghost" className="justify-start">
                <Link href={`/${locale}/discover/${shortcut.slug}`} onClick={() => trackShortcut(shortcut)}>
                  {shortcut.label}
                </Link>
              </Button>
            ) : (
              <Button
                key={shortcut.id}
                variant="ghost"
                className="justify-start"
                onClick={() => openShortcut(shortcut)}
              >
                {shortcut.label}
              </Button>
            ),
          )}
          {["30", "90"].map((days) => (
            <Button
              key={days}
              variant="ghost"
              className="justify-start"
              onClick={() => onFieldChange("freshnessDays", days)}
            >
              {copy.lastDays.replace("{days}", days)}
            </Button>
          ))}
          <Button
            variant="ghost"
            className="justify-start whitespace-normal text-left @min-[43rem]:hidden"
            onClick={() => onFieldChange("newOnly", true)}
          >
            {copy.newSinceVisit}
          </Button>
        </div>
      </details>
    </div>
  );
}
