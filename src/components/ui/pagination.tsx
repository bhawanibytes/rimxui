import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

type PaginationProps = React.ComponentProps<"nav"> & {
  /** The page people see now. The first one is 1. */
  page: number;
  /** How many pages there are. */
  pages: number;
  onPageChange: (page: number) => void;
};

const itemClass =
  "grid h-8 min-w-7 cursor-pointer place-items-center rounded-lg px-1 text-sm font-medium tabular-nums outline-hidden transition hover:bg-foreground/8 active:scale-92 focus-visible:ring-3 focus-visible:ring-ring/40 disabled:pointer-events-none disabled:opacity-40 @xs:min-w-8 aria-[current=page]:bg-primary aria-[current=page]:text-primary-foreground motion-reduce:transition-none [&_svg]:size-4";

export function Pagination({
  page,
  pages,
  onPageChange,
  className,
  ...props
}: PaginationProps) {
  // The first, the last, and the ones around the current page
  const shown = Array.from({ length: pages }, (_, index) => index + 1).filter(
    (n) => n === 1 || n === pages || Math.abs(n - page) <= 1,
  );

  return (
    <nav
      aria-label="Pages"
      className={cn("@container w-full", className)}
      {...props}
    >
      <ul className="flex items-center justify-center @xs:gap-0.5">
        <li>
          <button
            type="button"
            aria-label="Previous page"
            disabled={page <= 1}
            onClick={() => onPageChange(page - 1)}
            className={itemClass}
          >
            <ChevronLeft />
          </button>
        </li>
        {shown.map((n, index) => (
          <li key={n} className="flex items-center">
            {index > 0 && n - shown[index - 1] > 1 && (
              <span aria-hidden className="w-4 text-center @xs:w-6">
                …
              </span>
            )}
            <button
              type="button"
              aria-label={`Page ${n}`}
              aria-current={n === page ? "page" : undefined}
              onClick={() => onPageChange(n)}
              className={itemClass}
            >
              {n}
            </button>
          </li>
        ))}
        <li>
          <button
            type="button"
            aria-label="Next page"
            disabled={page >= pages}
            onClick={() => onPageChange(page + 1)}
            className={itemClass}
          >
            <ChevronRight />
          </button>
        </li>
      </ul>
    </nav>
  );
}
