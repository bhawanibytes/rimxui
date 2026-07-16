import { cn } from "@/lib/utils";

export function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      aria-hidden
      className={cn(
        "h-4 animate-pulse rounded-md bg-foreground/10 motion-reduce:animate-none",
        className,
      )}
      {...props}
    />
  );
}
