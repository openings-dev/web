"use client";

import { Suspense, useSyncExternalStore } from "react";
import { OpportunitiesScreen } from "@/app/opportunities/_components/opportunities-screen";
import { ProfileHero } from "@/app/opportunities/_components/opportunities-screen/profile-hero";
import { profileScreenPropsFromSource } from "@/app/opportunities/_components/opportunities-screen/controller/profile-summary";
import type { ShareableProfileSource } from "@/app/opportunities/_components/opportunities-screen/types";

interface OpportunitiesPageProps {
  profile?: ShareableProfileSource;
  showHeader?: boolean;
}

const subscribeToHydration = () => () => undefined;
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

function OpportunitiesFallback(): React.ReactNode {
  return (
    <section id="opportunity-results" className="mx-auto w-full max-w-[83rem] scroll-mt-20 px-5 pb-16 pt-6 sm:px-6 lg:px-8 lg:pt-11">
      <div className="rounded-card border border-line bg-surface p-5 sm:p-6">
        <div className="h-4 w-40 animate-pulse rounded-control bg-surface-muted" />
        <div className="mt-4 h-8 w-2/3 animate-pulse rounded-control bg-surface-muted/80" />
        <div className="mt-3 h-4 w-full animate-pulse rounded-control bg-surface-muted/70" />
      </div>
    </section>
  );
}

export function OpportunitiesPage({
  profile,
  showHeader = true,
}: OpportunitiesPageProps): React.ReactNode {
  // Static export renders the fallback for useSearchParams. Keep that same
  // initial view when the browser restores a different locale during hydration.
  const hydrated = useSyncExternalStore(subscribeToHydration, getClientSnapshot, getServerSnapshot);
  const screenProps = profile
    ? profileScreenPropsFromSource(profile)
    : { showHeader };

  return (
    <>
      {profile ? <ProfileHero source={profile} /> : null}
      {hydrated ? (
        <Suspense fallback={<OpportunitiesFallback />}>
          <OpportunitiesScreen {...screenProps} />
        </Suspense>
      ) : <OpportunitiesFallback />}
    </>
  );
}
