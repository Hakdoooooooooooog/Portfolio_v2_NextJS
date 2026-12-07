"use client";

import {
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronDownIcon } from "@/portfolio/components/icons";

export type AccordionItemData = {
  id: string;
  title: string;
  eyebrow?: string;
  content?: ReactNode;
  children?: readonly AccordionItemData[];
};

export type AccordionProps = {
  items: readonly AccordionItemData[];
  allowMultiple?: boolean;
  defaultOpenIds?: readonly string[];
  headingLevel?: 3 | 4 | 5;
  level?: 1 | 2;
  className?: string;
};

type HeadingTag = "h3" | "h4" | "h5";

function getHeadingTag(level: 3 | 4 | 5): HeadingTag {
  if (level === 3) return "h3";
  if (level === 4) return "h4";
  return "h5";
}

function getNextHeadingLevel(level: 3 | 4 | 5): 4 | 5 {
  return level === 3 ? 4 : 5;
}

/**
 * WAI-ARIA compliant single-level and multi-level Accordion.
 * Supports Enter/Space toggle and ArrowDown/ArrowUp/Home/End sibling navigation.
 */
export default function Accordion({
  items,
  allowMultiple = true,
  defaultOpenIds = [],
  headingLevel = 4,
  level = 1,
  className = "",
}: AccordionProps) {
  const [openIds, setOpenIds] = useState<string[]>(() => [...defaultOpenIds]);
  const triggerRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const baseId = useId();
  const shouldReduceMotion = useReducedMotion();

  const Heading = getHeadingTag(headingLevel);
  const childHeadingLevel = getNextHeadingLevel(headingLevel);
  const isNested = level === 2;

  const toggleItem = (id: string) => {
    setOpenIds((prev) => {
      const isOpen = prev.includes(id);
      if (isOpen) {
        return prev.filter((item) => item !== id);
      }
      return allowMultiple ? [...prev, id] : [id];
    });
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const count = items.length;
    if (count === 0) return;

    let targetIndex: number | null = null;
    if (e.key === "ArrowDown") {
      targetIndex = (index + 1) % count;
    } else if (e.key === "ArrowUp") {
      targetIndex = (index - 1 + count) % count;
    } else if (e.key === "Home") {
      targetIndex = 0;
    } else if (e.key === "End") {
      targetIndex = count - 1;
    }

    if (targetIndex !== null) {
      e.preventDefault();
      e.stopPropagation();
      triggerRefs.current[targetIndex]?.focus();
    }
  };

  return (
    <div
      className={`${
        isNested
          ? "pl-3 sm:pl-4 border-l-2 border-border-control flex flex-col gap-2"
          : "divide-y divide-border border-y border-border"
      } ${className}`}
    >
      {items.map((item, idx) => {
        const isOpen = openIds.includes(item.id);
        const triggerId = `${baseId}-trigger-${item.id}`;
        const panelId = `${baseId}-panel-${item.id}`;

        return (
          <div
            key={item.id}
            className={
              isNested
                ? "rounded-[4px] border border-border bg-background/80"
                : ""
            }
          >
            <Heading className="m-0">
              <button
                ref={(el) => {
                  triggerRefs.current[idx] = el;
                }}
                id={triggerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleItem(item.id)}
                onKeyDown={(e) => handleKeyDown(e, idx)}
                className={`flex w-full min-h-[44px] items-center justify-between gap-3 text-left transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                  isNested
                    ? "px-3 py-2.5 text-xs font-medium text-foreground hover:text-accent rounded-[4px]"
                    : "py-2.5 px-1 text-xs font-mono font-medium text-foreground hover:text-accent"
                }`}
              >
                <span className="flex items-baseline gap-2 min-w-0">
                  {item.eyebrow ? (
                    <span className="text-xs font-mono text-accent font-semibold shrink-0">
                      {item.eyebrow}
                    </span>
                  ) : null}
                  <span className="truncate">{item.title}</span>
                </span>

                <ChevronDownIcon
                  className={`size-4 shrink-0 text-muted transition-transform duration-200 motion-reduce:transition-none ${
                    isOpen ? "rotate-180 text-accent" : ""
                  }`}
                />
              </button>
            </Heading>

            <AnimatePresence initial={false}>
              {isOpen ? (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  initial={
                    shouldReduceMotion ? { opacity: 1 } : { height: 0, opacity: 0 }
                  }
                  animate={
                    shouldReduceMotion
                      ? { opacity: 1 }
                      : { height: "auto", opacity: 1 }
                  }
                  exit={
                    shouldReduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }
                  }
                  transition={
                    shouldReduceMotion
                      ? { duration: 0 }
                      : { duration: 0.2, ease: [0.16, 1, 0.3, 1] }
                  }
                  className="overflow-hidden"
                >
                  <div className={isNested ? "px-3 pb-3 pt-0.5" : "pb-3 pt-1 px-1"}>
                    {item.content ? (
                      <div className="text-xs text-muted leading-relaxed">
                        {item.content}
                      </div>
                    ) : null}

                    {item.children && item.children.length > 0 ? (
                      <Accordion
                        items={item.children}
                        allowMultiple={allowMultiple}
                        headingLevel={childHeadingLevel}
                        level={2}
                        className={item.content ? "mt-2.5" : ""}
                      />
                    ) : null}
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
