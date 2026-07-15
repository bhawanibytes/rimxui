import { cn } from "@/lib/utils";

export function Checkbox({
  className,
  ...props
}: Omit<React.ComponentProps<"input">, "type">) {
  return (
    <input
      type="checkbox"
      className={cn(
        "grid size-4.5 shrink-0 cursor-pointer appearance-none place-items-center rounded-[min(5px,var(--radius))] border-[1.5px] border-muted-foreground/70 bg-background outline-hidden transition-colors checked:border-primary checked:bg-primary indeterminate:border-primary indeterminate:bg-primary focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive motion-reduce:transition-none",
        // The tick is two borders of a small box, turned by 45 degrees
        "after:h-[5px] after:w-[9px] after:-translate-y-px after:-rotate-45 after:border-b-2 after:border-l-2 after:border-primary-foreground checked:after:content-['']",
        // The line for "some of them"
        "indeterminate:after:h-0 indeterminate:after:translate-y-0 indeterminate:after:rotate-0 indeterminate:after:border-l-0 indeterminate:after:content-['']",
        className,
      )}
      {...props}
    />
  );
}
