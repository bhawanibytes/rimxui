import { cn } from "@/lib/utils";

// A select can't contain an icon, so the arrow is a background
const arrow = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23888' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`;

export function Select({
  className,
  style,
  ...props
}: Omit<React.ComponentProps<"select">, "multiple" | "size">) {
  return (
    <select
      style={{ backgroundImage: arrow, ...style }}
      className={cn(
        "h-9.5 w-full min-w-0 cursor-pointer appearance-none truncate rounded-lg border border-input bg-background bg-size-[16px] bg-position-[right_10px_center] bg-no-repeat pr-8 pl-3 text-base font-normal text-foreground outline-hidden transition-[border-color,box-shadow] hover:border-foreground/30 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30 disabled:cursor-not-allowed disabled:border-input disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/30 motion-reduce:transition-none md:text-sm dark:bg-input/30",
        // The open list, so it is readable in dark mode too
        "[&_optgroup]:bg-popover [&_optgroup]:text-popover-foreground [&_option]:bg-popover [&_option]:text-popover-foreground",
        className,
      )}
      {...props}
    />
  );
}
