"use client";

import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

type ChatMessageProps = React.ComponentProps<"div"> & {
  from: "user" | "assistant";
  /** Shows a copy button, which copies this text. */
  copy?: string;
};

export function ChatMessage({
  from,
  copy,
  className,
  children,
  ...props
}: ChatMessageProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  return (
    <div
      className={cn(
        "grid gap-1.5 text-sm leading-relaxed transition-[opacity,translate] duration-300 ease-out motion-reduce:transition-none starting:translate-y-2 starting:opacity-0",
        from === "user" && "justify-items-end",
        className,
      )}
      {...props}
    >
      <span className="sr-only">
        {from === "user" ? "You said:" : "Answer:"}
      </span>
      <div
        className={cn(
          "min-w-0 space-y-3 wrap-anywhere",
          from === "user" &&
            "max-w-[84%] rounded-[calc(var(--radius)*1.4)] rounded-br-[min(4px,var(--radius))] bg-accent px-3.5 py-2 whitespace-pre-wrap",
        )}
      >
        {children}
      </div>
      {copy && (
        <button
          type="button"
          aria-label={copied ? "Copied" : "Copy"}
          onClick={async () => {
            await navigator.clipboard.writeText(copy);
            setCopied(true);
          }}
          className="-ml-1.5 grid size-7 cursor-pointer place-items-center rounded-md text-muted-foreground transition hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring active:scale-90 motion-reduce:transition-none"
        >
          {copied ? (
            <Check className="size-3.5 transition motion-reduce:transition-none starting:scale-50 starting:opacity-0" />
          ) : (
            <Copy className="size-3.5" />
          )}
        </button>
      )}
    </div>
  );
}
