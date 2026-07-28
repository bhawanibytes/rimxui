import { cn } from "@/lib/utils";

export function Label({ className, ...props }: React.ComponentProps<"label">) {
  return (
    <label
      className={cn(
        "grid gap-1.5 text-sm font-medium has-[[type=checkbox]:enabled,[type=radio]:enabled]:cursor-pointer has-[:disabled:not(option)]:text-muted-foreground",
        className,
      )}
      {...props}
    />
  );
}
