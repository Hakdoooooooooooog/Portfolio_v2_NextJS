"use client";

import { useState } from "react";
import { CheckIcon, CopyIcon } from "@/portfolio/components/icons";

type CopyEmailButtonProps = {
  email: string;
};

export default function CopyEmailButton({ email }: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const input = document.createElement("input");
      input.value = email;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={handleCopy}
        aria-label={`Copy email address ${email}`}
        className={`inline-flex min-h-[44px] items-center gap-2 rounded-[4px] border px-3.5 py-2 text-xs font-mono font-medium transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
          copied
            ? "border-emerald-600 dark:border-emerald-400 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
            : "border-border-control bg-background text-foreground hover:border-accent hover:text-accent"
        }`}
      >
        {copied ? (
          <CheckIcon className="size-4 shrink-0" />
        ) : (
          <CopyIcon className="size-4 shrink-0" />
        )}
        <span>{copied ? "Copied to clipboard" : "Copy email"}</span>
      </button>
      <span role="status" aria-live="polite" className="sr-only">
        {copied ? "Email copied to clipboard" : ""}
      </span>
    </>
  );
}
