import { cn } from "@/lib/utils";

export function Switch({
  className,
  ...props
}: Omit<React.ComponentProps<"input">, "type" | "role">) {
  return (
    <input
      type="checkbox"
      role="switch"
      className={cn(
        "h-5.5 w-9.5 shrink-0 cursor-pointer appearance-none rounded-[min(11px,calc(var(--radius)*2))] bg-muted-foreground/45 p-[3px] outline-hidden transition-colors checked:bg-primary focus-visible:ring-3 focus-visible:ring-ring/40 disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:transition-none",
        "before:block before:size-4 before:rounded-[inherit] before:bg-white before:transition-[translate,width,background-color] before:duration-200 before:ease-out checked:before:translate-x-4 checked:before:bg-primary-foreground motion-reduce:before:transition-none",
        // The knob gets wider while it is pressed
        "enabled:active:before:w-5 enabled:checked:active:before:translate-x-3",
        className,
      )}
      {...props}
    />
  );
}
