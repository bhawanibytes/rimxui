"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

type CliTabsProps = Omit<React.ComponentProps<"div">, "children"> & {
  /** The name of each tab and its command. */
  commands: Record<string, string>;
};

export function CliTabs({ commands, className, ...props }: CliTabsProps) {
  const names = Object.keys(commands);
  const [active, setActive] = useState(names[0]);
  const [copied, setCopied] = useState(false);

  async function copy() {
    await navigator.clipboard.writeText(commands[active]);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  return (
    <div
      className={cn(
        "w-full min-w-0 rounded-[calc(var(--radius)*1.5)] border bg-card text-sm text-card-foreground",
        className,
      )}
      {...props}
    >
      <div className="flex items-center gap-4 border-b pr-1.5 pl-4">
        {names.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={name === active}
            onClick={() => setActive(name)}
            className="-mb-px h-10 cursor-pointer border-b-2 border-transparent font-medium text-muted-foreground outline-hidden transition-colors hover:text-foreground focus-visible:border-ring motion-reduce:transition-none aria-pressed:border-foreground aria-pressed:text-foreground"
          >
            {name}
          </button>
        ))}
        <button
          type="button"
          aria-label={copied ? "Copied" : "Copy command"}
          onClick={copy}
          className="ml-auto grid size-8 shrink-0 cursor-pointer place-items-center rounded-lg text-muted-foreground outline-hidden transition hover:bg-muted hover:text-foreground focus-visible:ring-3 active:scale-90 motion-reduce:transition-none focus-visible:ring-ring/40"
        >
          {copied ? (
            <Check className="size-4 transition motion-reduce:transition-none starting:scale-50 starting:opacity-0" />
          ) : (
            <Copy className="size-4" />
          )}
        </button>
      </div>
      <code className="block px-4 py-3.5 font-mono text-[13px] leading-relaxed wrap-anywhere whitespace-pre-wrap">
        {commands[active]}
      </code>
    </div>
  );
}
