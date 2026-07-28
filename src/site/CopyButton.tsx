import { Check, Copy } from "lucide-react";
import { useCopy } from "./useCopy";

export function CopyButton({
  text,
  label,
  className = "",
}: {
  text: string;
  label: string;
  className?: string;
}) {
  const { copied, copy } = useCopy();
  const Icon = copied ? Check : Copy;
  return (
    <button
      type="button"
      onClick={() => copy(text)}
      aria-label={copied ? "Copied" : label}
      className={`grid size-8 shrink-0 place-items-center rounded-lg bg-sunk text-muted-foreground hover:bg-muted hover:text-foreground active:scale-90 ${className}`}
    >
      <Icon className={`size-4 ${copied ? "pop-in" : ""}`} />
    </button>
  );
}
