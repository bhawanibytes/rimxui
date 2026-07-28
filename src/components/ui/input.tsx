import { cn } from "@/lib/utils";

export function Input({ className, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      className={cn(
        "h-9.5 w-full min-w-0 rounded-lg border border-input bg-background px-3 text-base font-normal text-foreground outline-hidden transition-[border-color,box-shadow] placeholder:text-muted-foreground hover:border-foreground/30 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30 disabled:cursor-not-allowed disabled:border-input disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/30 motion-reduce:transition-none md:text-sm dark:bg-input/30",
        "file:mr-3 file:h-full file:bg-transparent file:font-medium",
        className,
      )}
      {...props}
    />
  );
}
