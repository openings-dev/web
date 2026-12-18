"use client";

import { Button } from "@/components/ui/button";
import { SlidersHorizontal } from "lucide-react";
import { useI18n } from "@/components/providers/i18n-provider/use-i18n";
import { opportunitiesScreenStyles } from "@/app/opportunities/_components/opportunities-screen/styles";
import { OpportunitiesScreenContent } from "@/app/opportunities/_components/opportunities-screen/opportunities-screen-content";
import { OpportunitiesScreenHeader } from "@/app/opportunities/_components/opportunities-screen/opportunities-screen-header";
import { useOpportunitiesScreenController } from "@/app/opportunities/_components/opportunities-screen/controller/use-opportunities-screen-controller";
import type { OpportunitiesScreenProps } from "@/app/opportunities/_components/opportunities-screen/types";

export function OpportunitiesScreen({
  showHeader = true,
  ...controllerProps
}: OpportunitiesScreenProps): React.ReactNode {
  const { messages } = useI18n();
  const controller = useOpportunitiesScreenController(controllerProps);

  return (
    <section
      id={showHeader || controller.forcedScope ? "opportunity-results" : undefined}
      className={opportunitiesScreenStyles}
    >
      {controller.forcedScope ? (
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-2xl font-semibold tracking-tight">{messages.profiles.publications}</h2>
          <Button
            variant="outline"
            className="rounded-full"
            aria-haspopup="dialog"
            onClick={() => controller.setFiltersModalOpen(true)}
          >
            <SlidersHorizontal aria-hidden="true" />
            {messages.opportunities.workspace.filters}
          </Button>
        </div>
      ) : (
        <OpportunitiesScreenHeader controller={controller} />
      )}
      <OpportunitiesScreenContent controller={controller} />
    </section>
  );
}
