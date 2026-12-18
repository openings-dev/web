"use client";

import * as React from "react";
import { cn } from "@/lib/utils/tailwind";
import type { DetailsDialogProps } from "./types";

export function DetailsDialog({
  dialogId,
  dialogLabel,
  specimenMode,
  onClose,
  children,
}: DetailsDialogProps): React.ReactNode {
  const dialogRef = React.useRef<HTMLDialogElement>(null);

  React.useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const desktop = window.matchMedia("(min-width: 64rem)");
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    // show() keeps the adjacent results interactive. showModal() makes the
    // underlying list inert and traps focus on narrow screens.
    function syncPresentation() {
      if (!dialog) return;
      if (dialog.open) dialog.close();
      if (desktop.matches && !specimenMode) {
        root.style.overflow = previousOverflow;
        dialog.show();
        const bottom = dialog.getBoundingClientRect().bottom;
        if (bottom > window.innerHeight) {
          dialog.scrollIntoView({ block: "nearest" });
        }
      } else {
        root.style.overflow = "hidden";
        dialog.showModal();
      }
      dialog.querySelector<HTMLElement>("[data-detail-close]")?.focus({ preventScroll: true });
    }

    syncPresentation();
    desktop.addEventListener("change", syncPresentation);
    return () => {
      desktop.removeEventListener("change", syncPresentation);
      root.style.overflow = previousOverflow;
      if (dialog.open) dialog.close();
    };
  }, [specimenMode]);

  return (
    <dialog
      id={dialogId}
      ref={dialogRef}
      aria-label={dialogLabel}
      className={cn(
        "fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-hidden bg-paper p-0 text-foreground backdrop:bg-overlay open:block",
        !specimenMode && "lg:sticky lg:inset-auto lg:top-24 lg:h-[min(53.125rem,calc(100dvh-7.5rem))] lg:min-w-0 lg:rounded-panel lg:border lg:border-line xl:top-[6.9375rem] xl:h-[min(53.125rem,calc(100dvh-9.375rem))]",
      )}
      onKeyDown={(event) => {
        if (event.key !== "Escape" || event.defaultPrevented) return;
        event.preventDefault();
        onClose();
      }}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
    >
      {children}
    </dialog>
  );
}
