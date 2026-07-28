import { Check, Sparkles } from "lucide-react";
import { pageAsMarkdown } from "./pageAsMarkdown";
import { useCopy } from "./useCopy";

/** Copies the whole page as text that an AI tool understands. */
export function CopyForAI() {
  const { copied, copy } = useCopy();
  const Icon = copied ? Check : Sparkles;

  return (
    <button
      type="button"
      onClick={(event) => copy(pageAsMarkdown(event.currentTarget))}
      className="flex h-8.5 min-w-[122px] items-center justify-center gap-1.5 rounded-lg border px-3 text-sm font-medium hover:bg-sunk"
    >
      <Icon className={`size-4 ${copied ? "pop-in" : ""}`} />
      <span aria-live="polite">{copied ? "Copied" : "Copy for AI"}</span>
    </button>
  );
}
