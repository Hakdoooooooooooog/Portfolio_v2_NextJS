"use client";

import { useId, useState, type ReactNode } from "react";
import { ChevronDownIcon } from "@/portfolio/components/icons";

export type SeeMoreProps = {
  /** Optional list of bullet strings to truncate after `visibleCount`. */
  items?: readonly string[];
  /** Number of list items visible when collapsed (defaults to 2). */
  visibleCount?: number;
  /** Optional prose content or block to clamp via CSS line-clamp when collapsed. */
  children?: ReactNode;
  /** CSS clamp class applied to `children` when collapsed (defaults to `line-clamp-3`). */
  clampClassName?: string;
  /** Accessible subject appended via sr-only (e.g. "TicketSupport"). */
  contextLabel?: string;
  /** Optional additional class for the wrapper. */
  className?: string;
  /** Optional additional class for the list element when `items` is used. */
  listClassName?: string;
};

/**
 * Progressive-disclosure wrapper for long prose or bullet lists.
 * Renders the toggle inline within text (rather than a boxed CTA) while
 * maintaining a >=44px accessible hit area and clear keyboard focus ring.
 */
export default function SeeMore({
  items,
  visibleCount = 2,
  children,
  clampClassName = "line-clamp-3",
  contextLabel,
  className = "",
  listClassName = "mt-2.5 list-disc list-outside text-small text-muted pl-4 flex flex-col gap-1.5 leading-relaxed",
}: SeeMoreProps) {
  const [expanded, setExpanded] = useState(false);
  const contentId = useId();

  const renderInlineToggle = (hiddenCount?: number) => (
    <button
      type="button"
      onClick={() => setExpanded((prev) => !prev)}
      aria-expanded={expanded}
      aria-controls={contentId}
      className="inline-flex min-h-[44px] min-w-[44px] items-center gap-1 -my-2.5 py-2.5 px-1 rounded-[4px] font-sans text-small font-medium text-accent hover:text-foreground underline underline-offset-4 decoration-accent/60 hover:decoration-foreground whitespace-nowrap align-baseline transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      <span>{expanded ? "See less" : "See more"}</span>
      {!expanded && hiddenCount ? (
        <span className="sr-only"> ({hiddenCount} more)</span>
      ) : null}
      {contextLabel ? (
        <span className="sr-only"> about {contextLabel}</span>
      ) : null}
      <ChevronDownIcon
        className={`size-4 shrink-0 transition-transform duration-200 motion-reduce:transition-none ${
          expanded ? "rotate-180" : ""
        }`}
      />
    </button>
  );

  if (items) {
    const canCollapse = items.length > visibleCount;
    const shownItems =
      expanded || !canCollapse ? items : items.slice(0, visibleCount);
    const hiddenCount = items.length - visibleCount;

    return (
      <div className={className}>
        <ul id={contentId} className={listClassName}>
          {shownItems.map((item, idx) => {
            const isLastShown = idx === shownItems.length - 1;
            return (
              <li key={item.slice(0, 48)}>
                <span>{item}</span>
                {canCollapse && isLastShown ? (
                  <>
                    {" "}
                    {renderInlineToggle(hiddenCount)}
                  </>
                ) : null}
              </li>
            );
          })}
        </ul>
      </div>
    );
  }

  return (
    <div className={className}>
      <div id={contentId} className={expanded ? "" : clampClassName}>
        {children}
        {expanded ? (
          <>
            {" "}
            {renderInlineToggle()}
          </>
        ) : null}
      </div>
      {!expanded ? (
        <div className="mt-1">{renderInlineToggle()}</div>
      ) : null}
    </div>
  );
}
