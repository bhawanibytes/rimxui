import { cn } from "@/lib/utils";

export function Textarea({
  className,
  ...props
}: React.ComponentProps<"textarea">) {
  return (
    <textarea
      className={cn(
        "field-sizing-content min-h-20 w-full min-w-0 resize-y rounded-lg border border-input bg-background px-3 py-2 text-base font-normal text-foreground outline-hidden transition-[border-color,box-shadow] placeholder:text-muted-foreground hover:border-foreground/30 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30 disabled:cursor-not-allowed disabled:border-input disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/30 motion-reduce:transition-none md:text-sm dark:bg-input/30",
        className,
      )}
      {...props}
    />
  );
}
