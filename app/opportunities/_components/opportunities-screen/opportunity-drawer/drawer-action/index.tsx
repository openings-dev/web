import * as React from "react";
import {
  Bookmark, ChevronRight, CircleAlert, Ellipsis, Flag, Info,
  Link2, Mail, Share2, X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/components/providers/i18n-provider/use-i18n";
import { JobFeedback } from "@/app/opportunities/_components/opportunity-details/types";
import { DETAIL_COPY } from "@/app/opportunities/_components/opportunity-details/copy";
import { ActionStep } from "./types";

interface DrawerActionProps {
  title: string;
  actionsLabel: string;
  closeActionsLabel: string;
  shareUrl: string;
  inert: boolean;
  isSaved: boolean;
  reportReasons: string[];
  reportHref: (reason: string) => string;
  onToggleSaved: () => void;
  onShowSource: () => void;
  onShareFeedback: (message: JobFeedback) => void;
}

export function DrawerAction({
  title,
  actionsLabel,
  closeActionsLabel,
  shareUrl,
  inert,
  isSaved,
  reportReasons,
  reportHref,
  onToggleSaved,
  onShowSource,
  onShareFeedback,
}: DrawerActionProps): React.ReactNode {
  const { messages, locale } = useI18n();
  const copy = messages.opportunities.card;
  const text = DETAIL_COPY[locale];
  const [step, setStep] = React.useState(ActionStep.Closed);
  const [reason, setReason] = React.useState("");
  const [manualShare, setManualShare] = React.useState(false);
  const actionsButtonRef = React.useRef<HTMLButtonElement>(null);
  const sheetRef = React.useRef<HTMLDialogElement>(null);
  const closeButtonRef = React.useRef<HTMLButtonElement>(null);
  const actionsTitleId = React.useId();
  const actionsOpen = step !== ActionStep.Closed;
  const heading = step === ActionStep.Report ? copy.reportProblem
    : step === ActionStep.Review ? text.review : text.actions;

  React.useLayoutEffect(() => {
    const sheet = sheetRef.current;
    if (!actionsOpen || !sheet) return;
    const actionsButton = actionsButtonRef.current;
    sheet.showModal();
    return () => {
      sheet.close();
      actionsButton?.focus();
    };
  }, [actionsOpen]);

  React.useLayoutEffect(() => {
    if (actionsOpen) closeButtonRef.current?.focus();
  }, [actionsOpen, step]);

  function close() {
    setStep(ActionStep.Closed);
    setManualShare(false);
  }

  function handleSecondaryAction(action: () => void) {
    close();
    action();
  }

  async function share() {
    if (navigator.share) {
      try {
        await navigator.share({ title, url: shareUrl });
        handleSecondaryAction(() => onShareFeedback(JobFeedback.Shared));
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      handleSecondaryAction(() => onShareFeedback(JobFeedback.Copied));
    } catch {
      setManualShare(true);
    }
  }

  const actionRows = [
    {
      label: isSaved ? copy.unsave : copy.save,
      icon: <Bookmark fill={isSaved ? "currentColor" : "none"} aria-hidden="true" />,
      onClick: () => handleSecondaryAction(onToggleSaved),
    },
    {
      label: copy.share,
      icon: <Share2 aria-hidden="true" />,
      onClick: share,
    },
    {
      label: text.source,
      icon: <Info aria-hidden="true" />,
      onClick: () => handleSecondaryAction(onShowSource),
    },
    {
      label: copy.reportProblem,
      icon: <Flag aria-hidden="true" />,
      onClick: () => setStep(ActionStep.Report),
    },
  ];

  return (
    <>
      <Button
        ref={actionsButtonRef}
        type="button"
        variant="ghost"
        size="icon"
        className="border-0 text-primary-deep [&_svg]:size-5"
        disabled={inert}
        aria-label={actionsLabel}
        aria-haspopup="dialog"
        aria-expanded={actionsOpen}
        onClick={() => setStep(ActionStep.Actions)}
      >
        <Ellipsis aria-hidden="true" />
      </Button>
      <dialog
        ref={sheetRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={actionsTitleId}
        className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none items-end justify-center overflow-hidden overscroll-contain bg-transparent p-0 text-foreground backdrop:bg-overlay open:flex sm:items-center"
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
        onCancel={(event) => {
          event.preventDefault();
          event.stopPropagation();
          close();
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            event.preventDefault();
            event.stopPropagation();
            close();
          }
        }}
      >
        <div className="max-h-[95dvh] w-full max-w-[30rem] overflow-y-auto overscroll-contain rounded-t-editorial bg-paper px-5 pt-3 pb-[max(2rem,env(safe-area-inset-bottom))] shadow-floating-lg sm:rounded-editorial sm:px-6 sm:pt-6">
          <div aria-hidden="true" className="mx-auto mb-3 h-1 w-11 rounded-full bg-line sm:hidden" />
          <div className="flex items-center justify-between gap-3">
            <h2 id={actionsTitleId} className="font-display text-[1.6875rem] leading-tight font-semibold tracking-tight">
              {heading}
            </h2>
            <Button
              ref={closeButtonRef}
              type="button"
              variant="ghost"
              size="icon"
              className="border-0 text-foreground [&_svg]:size-5"
              aria-label={closeActionsLabel}
              onClick={close}
            >
              <X aria-hidden="true" />
            </Button>
          </div>
          <p className="mt-2 text-product-body text-muted-foreground [overflow-wrap:anywhere]">
            {step === ActionStep.Report ? text.reason : title}
          </p>

          {step === ActionStep.Actions ? (
            <div className="mt-6">
              {actionRows.map(({ label, icon, onClick }) => (
                <button
                  type="button"
                  key={label}
                  className="flex min-h-[3.75rem] w-full items-center gap-4 border-t border-line px-1.5 text-left font-semibold hover:bg-surface-muted"
                  onClick={onClick}
                >
                  <span className="border-0 text-primary-deep [&_svg]:size-5">{icon}</span>
                  {label}
                  <ChevronRight className="ml-auto size-5 shrink-0 text-muted-foreground" aria-hidden="true" />
                </button>
              ))}
              {manualShare ? (
                <label className="mt-4 block text-sm text-muted-foreground">
                  <span role="alert">{text.manualShare}</span>
                  <input
                    readOnly
                    className="mt-2 h-12 w-full rounded-control border border-control px-3 text-foreground"
                    value={shareUrl}
                    onFocus={(event) => event.currentTarget.select()}
                  />
                </label>
              ) : null}
            </div>
          ) : null}

          {step === ActionStep.Report ? (
            <div className="mt-6">
              {reportReasons.map((label) => (
                <button
                  type="button"
                  key={label}
                  className="flex min-h-14 w-full items-center gap-3 border-t border-line px-1.5 text-left font-semibold hover:bg-surface-muted"
                  onClick={() => {
                    setReason(label);
                    setStep(ActionStep.Review);
                  }}
                >
                  {label === text.brokenLink
                    ? <Link2 className="size-5 shrink-0 text-primary-deep" aria-hidden="true" />
                    : <CircleAlert className="size-5 shrink-0 text-primary-deep" aria-hidden="true" />}
                  {label}
                  <ChevronRight className="ml-auto size-5 shrink-0 text-muted-foreground" aria-hidden="true" />
                </button>
              ))}
            </div>
          ) : null}

          {step === ActionStep.Review ? (
            <div className="mt-6 border-t border-line pt-5">
              <p className="flex items-center gap-2 font-semibold">
                <Flag className="size-5 shrink-0 text-primary-deep" aria-hidden="true" />{reason}
              </p>
              <p className="mt-3 text-product-body text-muted-foreground">{text.instructions}</p>
              <Button asChild size="lg" className="mt-6 w-full whitespace-normal">
                <a href={reportHref(reason)}><Mail aria-hidden="true" />{text.email}</a>
              </Button>
              <Button type="button" variant="outline" className="mt-3 w-full" onClick={close}>
                {text.reviewJob}
              </Button>
            </div>
          ) : null}
        </div>
      </dialog>
    </>
  );
}
