import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export function Accordion({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return <div className={cn("w-full divide-y", className)} {...props} />;
}

/** Items with the same `name` close each other. */
export function AccordionItem({
  className,
  ...props
}: React.ComponentProps<"details">) {
  return (
    <details
      className={cn(
        "group",
        // Opens smoothly in browsers that can do it, and at once in the others
        "[interpolate-size:allow-keywords] [&::details-content]:h-0 [&::details-content]:overflow-y-clip [&::details-content]:transition-[height,content-visibility] [&::details-content]:transition-discrete [&::details-content]:duration-250 [&::details-content]:ease-out open:[&::details-content]:h-auto motion-reduce:[&::details-content]:transition-none",
        className,
      )}
      {...props}
    />
  );
}

export function AccordionTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<"summary">) {
  return (
    <summary
      className={cn(
        "flex cursor-pointer list-none items-center justify-between gap-3 rounded-lg py-3 text-sm font-semibold outline-hidden focus-visible:ring-3 focus-visible:ring-ring/40 hover:[&>svg]:text-foreground [&::-webkit-details-marker]:hidden",
        className,
      )}
      {...props}
    >
      {children}
      <ChevronDown className="size-4 shrink-0 text-muted-foreground transition duration-250 ease-out group-open:rotate-180 motion-reduce:transition-none" />
    </summary>
  );
}

export function AccordionContent({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      className={cn("pb-3.5 text-sm text-muted-foreground", className)}
      {...props}
    />
  );
}
