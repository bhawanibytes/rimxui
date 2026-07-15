import { cn } from "@/lib/utils";

export function RadioButton({
  className,
  ...props
}: Omit<React.ComponentProps<"input">, "type">) {
  return (
    <input
      type="radio"
      className={cn(
        "grid size-4.5 shrink-0 cursor-pointer appearance-none place-items-center rounded-full border-[1.5px] border-muted-foreground/70 bg-background outline-hidden transition-colors checked:border-primary checked:bg-primary focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive motion-reduce:transition-none",
        "after:size-[7px] after:rounded-full after:bg-primary-foreground checked:after:content-['']",
        className,
      )}
      {...props}
    />
  );
}
