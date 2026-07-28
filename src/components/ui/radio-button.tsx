import { cn } from "@/lib/utils";

export function RadioButton({
  className,
  ...props
}: Omit<React.ComponentProps<"input">, "type">) {
  return (
    <input
      type="radio"
      className={cn(
        "grid size-4.5 shrink-0 cursor-pointer appearance-none place-items-center rounded-full border-[1.5px] border-muted-foreground/70 bg-background outline-hidden transition active:scale-90 enabled:not-checked:hover:border-foreground/70 checked:border-primary checked:bg-primary focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive motion-reduce:transition-none",
        "after:size-[7px] after:rounded-full after:scale-0 after:bg-primary-foreground after:transition-[scale] after:content-[''] checked:after:scale-100 motion-reduce:after:transition-none",
        className,
      )}
      {...props}
    />
  );
}
