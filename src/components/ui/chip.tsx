import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const chipVariants = cva(
  "inline-flex h-6.5 shrink-0 items-center gap-1.5 rounded-[min(13px,calc(var(--radius)*2))] px-2.5 text-[13px] font-medium whitespace-nowrap outline-hidden transition focus-visible:ring-3 focus-visible:ring-ring/40 aria-pressed:bg-primary aria-pressed:text-primary-foreground [button&]:aria-pressed:hover:bg-primary/90 [button&]:active:scale-95 motion-reduce:transition-none [&_svg]:size-3.5",
  {
    variants: {
      // Coloured text is mixed with the text colour, so it stays readable
      variant: {
        default:
          "bg-foreground/8 text-foreground [button&]:not-aria-pressed:hover:bg-foreground/14",
        primary:
          "bg-primary/12 text-[color-mix(in_oklab,var(--primary),var(--foreground)_20%)] [button&]:not-aria-pressed:hover:bg-primary/20",
        outline:
          "border text-foreground [button&]:not-aria-pressed:hover:bg-foreground/8",
        destructive:
          "bg-destructive/10 text-[color-mix(in_oklab,var(--destructive),var(--foreground)_20%)] [button&]:not-aria-pressed:hover:bg-destructive/18",
      },
    },
    defaultVariants: { variant: "default" },
  },
);

type ChipProps = React.ComponentProps<"span"> &
  VariantProps<typeof chipVariants>;

export function Chip({ variant, className, ...props }: ChipProps) {
  return (
    <span className={cn(chipVariants({ variant }), className)} {...props} />
  );
}
