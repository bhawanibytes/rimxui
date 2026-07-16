import { Children } from "react";
import { cn } from "@/lib/utils";

/** Each child is one part of the path. */
export function Breadcrumbs({
  className,
  children,
  ...props
}: React.ComponentProps<"nav">) {
  return (
    <nav
      aria-label="Breadcrumbs"
      className={cn(
        "text-sm text-muted-foreground [&_[aria-current]]:font-semibold [&_[aria-current]]:text-foreground [&_a]:rounded-sm [&_a]:hover:text-foreground [&_a]:hover:underline",
        className,
      )}
      {...props}
    >
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {Children.toArray(children).map((part, index) => (
          <li key={index} className="flex items-center gap-2">
            {index > 0 && <span aria-hidden>/</span>}
            {part}
          </li>
        ))}
      </ol>
    </nav>
  );
}
