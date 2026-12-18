import { useLayoutEffect, useRef } from "react";
import { findOpportunityTrigger } from "../opportunity-card/trigger-contract";

// A two-column grid becomes a single column beside the details pane.
// Preserve the selected card's screen position across both layout changes.
export function useResultPosition(selectedId: string | null) {
  const anchor = useRef<{ id: string; top: number } | null>(null);

  useLayoutEffect(() => {
    const previous = anchor.current;
    if (!previous || (selectedId && previous.id !== selectedId)) return;

    const frame = window.requestAnimationFrame(() => {
      if (!selectedId) anchor.current = null;
      const trigger = findOpportunityTrigger(previous.id);
      if (!trigger) return;
      const { top, height } = trigger.getBoundingClientRect();
      const safeTop = Math.max(96, Math.min(previous.top, window.innerHeight - height - 16));
      window.scrollBy({ top: top - safeTop, behavior: "instant" });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [selectedId]);

  return (id: string) => {
    const trigger = findOpportunityTrigger(id);
    if (trigger) anchor.current = { id, top: trigger.getBoundingClientRect().top };
  };
}
